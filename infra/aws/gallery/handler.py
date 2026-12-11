"""Private photo gallery API for the Japan 2027 trip site.

Lambda Function URL (CORS limited to the site). Photos live in a private S3
bucket (Block Public Access on); the browser only ever gets short-lived
presigned URLs, and only after the shared passphrase was checked.

Routes (all POST, JSON body):
  /login   {pass, who}           -> {token, exp}
  /list    {}                    -> {photos:[...]} with 1 h GET links (thumb + web)
  /sign    {n, types:[...]}      -> {items:[{id, post:{orig,web,th}}]} presigned POSTs (15 min)
  /save    {id, meta}            -> {photo}
  /update  {id, day?, place?, cap?, fav?}
  /orig    {id}                  -> {url} 1 h GET link to the full original (download)
  /delete  {id}
"""
import base64, hashlib, hmac, json, os, re, secrets, time, datetime
import boto3
from botocore.config import Config
from botocore.exceptions import ClientError

BUCKET = os.environ["PHOTO_BUCKET"]
TABLE = os.environ["PHOTO_TABLE"]
PASS_SALT = bytes.fromhex(os.environ["PASS_SALT"])
PASS_HASH = bytes.fromhex(os.environ["PASS_HASH"])
PASS_ITER = int(os.environ.get("PASS_ITER", "120000"))
TOKEN_KEY = os.environ["TOKEN_KEY"].encode()
TOKEN_DAYS = int(os.environ.get("TOKEN_DAYS", "90"))
MAX_FAILS = int(os.environ.get("MAX_LOGIN_FAILS_PER_DAY", "30"))
MAX_BYTES = int(os.environ.get("MAX_ORIG_MB", "40")) * 1024 * 1024
MAX_PHOTOS = int(os.environ.get("MAX_PHOTOS", "6000"))
GET_TTL = 3600

s3 = boto3.client("s3", config=Config(signature_version="s3v4", s3={"addressing_style": os.environ.get("S3_ADDRESSING", "virtual")}),
                  region_name=os.environ.get("AWS_REGION", "ap-southeast-1"))
ddb = boto3.client("dynamodb")
ID_RE = re.compile(r"^[0-9]{13}-[a-z0-9]{8}$")
TYPES = {"image/jpeg": "jpg", "image/png": "png", "image/heic": "heic", "image/heif": "heif", "image/webp": "webp"}
WHO = {"heart", "partner"}


def _resp(code, body):
    return {"statusCode": code, "headers": {"content-type": "application/json", "cache-control": "no-store"},
            "body": json.dumps(body, ensure_ascii=False)}


def _b64(b):
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()


def _make_token(who):
    exp = int(time.time()) + TOKEN_DAYS * 86400
    body = _b64(json.dumps({"w": who, "e": exp}, separators=(",", ":")).encode())
    sig = _b64(hmac.new(TOKEN_KEY, body.encode(), hashlib.sha256).digest())
    return body + "." + sig, exp


def _check_token(tok):
    try:
        body, sig = tok.split(".", 1)
        good = _b64(hmac.new(TOKEN_KEY, body.encode(), hashlib.sha256).digest())
        if not hmac.compare_digest(sig, good):
            return None
        pad = "=" * (-len(body) % 4)
        data = json.loads(base64.urlsafe_b64decode(body + pad))
        if data.get("e", 0) < time.time():
            return None
        return data.get("w")
    except Exception:
        return None


def _today():
    return datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).strftime("%Y-%m-%d")


def _fail_count(add):
    key = {"pk": {"S": "fail"}, "sk": {"S": _today()}}
    if add:
        r = ddb.update_item(TableName=TABLE, Key=key, UpdateExpression="ADD n :one SET expires = :e",
                            ExpressionAttributeValues={":one": {"N": "1"}, ":e": {"N": str(int(time.time()) + 3 * 86400)}},
                            ReturnValues="UPDATED_NEW")
        return int(r["Attributes"]["n"]["N"])
    r = ddb.get_item(TableName=TABLE, Key=key)
    return int(r.get("Item", {}).get("n", {}).get("N", "0"))


def _url(key, download=None):
    p = {"Bucket": BUCKET, "Key": key}
    if download:
        p["ResponseContentDisposition"] = 'attachment; filename="%s"' % download
    return s3.generate_presigned_url("get_object", Params=p, ExpiresIn=GET_TTL)


def _clean_meta(m):
    out = {}
    def num(k, lo, hi):
        v = m.get(k)
        if isinstance(v, (int, float)) and lo <= v <= hi:
            out[k] = v
    num("taken", 0, 4102444800000)  # ms epoch
    num("lat", -90, 90)
    num("lng", -180, 180)
    num("w", 1, 20000)
    num("h", 1, 20000)
    num("bytes", 1, MAX_BYTES)
    d = m.get("day")
    if isinstance(d, int) and (d == 0 or 14 <= d <= 21):
        out["day"] = d
    for k, n in (("place", 40), ("cap", 500)):
        v = m.get(k)
        if isinstance(v, str):
            out[k] = v.strip()[:n]
    if m.get("ext") in TYPES.values():
        out["ext"] = m["ext"]
    if m.get("fav") is True:
        out["fav"] = True
    return out


def _item_to_photo(it):
    p = json.loads(it["meta"]["S"])
    pid = it["sk"]["S"]
    p["id"] = pid
    p["who"] = it.get("who", {}).get("S", "")
    p["th"] = _url("th/%s.jpg" % pid)
    p["web"] = _url("web/%s.jpg" % pid)
    return p


def _get(pid):
    r = ddb.get_item(TableName=TABLE, Key={"pk": {"S": "photo"}, "sk": {"S": pid}})
    return r.get("Item")


def _put(pid, who, meta):
    ddb.put_item(TableName=TABLE, Item={"pk": {"S": "photo"}, "sk": {"S": pid}, "who": {"S": who},
                                        "meta": {"S": json.dumps(meta, ensure_ascii=False, separators=(",", ":"))}})


# ---------- shared pins (Google Maps links per day) ----------
PIN_ID = re.compile(r"^[a-z0-9-]{1,40}$")
MAX_PINS = int(os.environ.get("MAX_PINS", "200"))


def _maps_url(u):
    from urllib.parse import urlsplit
    if not isinstance(u, str) or len(u) > 500:
        return False
    try:
        x = urlsplit(u)
    except Exception:
        return False
    if x.scheme != "https" or x.username or x.password or x.port:
        return False
    h, path = (x.hostname or "").lower(), x.path or ""
    if h == "maps.app.goo.gl":
        return True
    if h == "goo.gl":
        return path.startswith("/maps")
    if re.match(r"^(www\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$", h):
        return path.startswith("/maps")
    if re.match(r"^maps\.google\.[a-z]{2,3}(\.[a-z]{2})?$", h):
        return True
    return False


def _query_all(pk):
    items, kw = [], {"TableName": TABLE, "KeyConditionExpression": "pk = :p", "ExpressionAttributeValues": {":p": {"S": pk}}}
    while True:
        r = ddb.query(**kw)
        items += r.get("Items", [])
        if "LastEvaluatedKey" not in r:
            return items
        kw["ExclusiveStartKey"] = r["LastEvaluatedKey"]


def _rev(bump):
    key = {"pk": {"S": "rev"}, "sk": {"S": "pins"}}
    if bump:
        r = ddb.update_item(TableName=TABLE, Key=key, UpdateExpression="ADD n :one",
                            ExpressionAttributeValues={":one": {"N": "1"}}, ReturnValues="UPDATED_NEW")
        return int(r["Attributes"]["n"]["N"])
    return int(ddb.get_item(TableName=TABLE, Key=key).get("Item", {}).get("n", {}).get("N", "0"))


def _pins_state():
    out = {}
    for it in _query_all("PIN"):
        p = json.loads(it["v"]["S"])
        out.setdefault(it["sk"]["S"].split("#", 1)[0], []).append(p)
    for v in out.values():
        v.sort(key=lambda p: p.get("at", 0))
    return {"pins": out, "rev": _rev(False)}


def _pins_op(data, who):
    op, day = data.get("op"), str(data.get("day", ""))
    if not (day.isdigit() and 14 <= int(day) <= 21):
        return _resp(400, {"error": "day"})
    if op == "del":
        pid = str(data.get("id", ""))
        if not PIN_ID.match(pid):
            return _resp(400, {"error": "id"})
        ddb.delete_item(TableName=TABLE, Key={"pk": {"S": "PIN"}, "sk": {"S": day + "#" + pid}})
        _rev(True)
        return _resp(200, _pins_state())
    if op != "add":
        return _resp(400, {"error": "op"})
    pin = data.get("pin") if isinstance(data.get("pin"), dict) else {}
    pid = str(pin.get("id", ""))
    if not PIN_ID.match(pid):
        return _resp(400, {"error": "id"})
    if not _maps_url(pin.get("url")):
        return _resp(400, {"error": "url"})
    clean = {"id": pid, "url": pin["url"], "by": who, "at": int(time.time() * 1000)}
    for k, n in (("label", 60), ("note", 120), ("k", 20), ("stop", 40)):
        v = pin.get(k)
        if v is not None:
            if not isinstance(v, str) or len(v) > n:
                return _resp(400, {"error": k})
            clean[k] = v.strip()
    cnt = ddb.query(TableName=TABLE, KeyConditionExpression="pk = :p", Select="COUNT",
                    ExpressionAttributeValues={":p": {"S": "PIN"}}).get("Count", 0)
    if cnt >= MAX_PINS:
        return _resp(429, {"error": "full"})
    ddb.put_item(TableName=TABLE, Item={"pk": {"S": "PIN"}, "sk": {"S": day + "#" + pid},
                                        "v": {"S": json.dumps(clean, ensure_ascii=False)}})
    _rev(True)
    return _resp(200, _pins_state())


# ---------- shared small values: stop notes + booking ticks ----------
KV_NS = {"notes": (re.compile(r"^[A-Za-z0-9_-]{1,40}$"), 1000), "bk": (re.compile(r"^[A-Za-z0-9_-]{1,40}$"), 5)}
MAX_KV = 600


def _kv_state():
    out = {"notes": {}, "bk": {}}
    for it in _query_all("kv"):
        ns, key = it["sk"]["S"].split("#", 1)
        if ns in out:
            out[ns][key] = {"v": it["v"]["S"], "by": it.get("by", {}).get("S", ""), "at": int(it["at"]["N"])}
    return out


def _kv_set(data, who):
    ns, key, val = data.get("ns"), str(data.get("key", "")), data.get("val")
    if ns not in KV_NS or not KV_NS[ns][0].match(key):
        return _resp(400, {"error": "key"})
    if ns == "bk":
        val = "1" if val in (True, "1", 1) else ""
    if not isinstance(val, str) or len(val) > KV_NS[ns][1]:
        return _resp(400, {"error": "val"})
    k = {"pk": {"S": "kv"}, "sk": {"S": ns + "#" + key}}
    if val == "":
        ddb.delete_item(TableName=TABLE, Key=k)
    else:
        cnt = ddb.query(TableName=TABLE, KeyConditionExpression="pk = :p", Select="COUNT",
                        ExpressionAttributeValues={":p": {"S": "kv"}}).get("Count", 0)
        if cnt >= MAX_KV:
            return _resp(429, {"error": "full"})
        ddb.put_item(TableName=TABLE, Item=dict(k, v={"S": val}, by={"S": who}, at={"N": str(int(time.time() * 1000))}))
    return _resp(200, _kv_state())


def handler(event, context):
    http = event.get("requestContext", {}).get("http", {})
    method = http.get("method")
    path = (http.get("path") or "/").rstrip("/") or "/"
    if method != "POST" and not (method == "GET" and path in ("/pins", "/kv")):
        return _resp(405, {"error": "method"})
    try:
        raw = (event.get("body") if method == "POST" else None) or "{}"
        if event.get("isBase64Encoded"):
            raw = base64.b64decode(raw).decode("utf-8")
        if len(raw) > 20000:
            return _resp(413, {"error": "too_big"})
        data = json.loads(raw)
        if not isinstance(data, dict):
            raise ValueError
    except Exception:
        return _resp(400, {"error": "bad_json"})

    if path == "/login":
        if _fail_count(False) >= MAX_FAILS:
            return _resp(429, {"error": "locked_today"})
        pw = str(data.get("pass", ""))[:200].strip().lower().encode()
        got = hashlib.pbkdf2_hmac("sha256", pw, PASS_SALT, PASS_ITER)
        if not hmac.compare_digest(got, PASS_HASH):
            _fail_count(True)
            return _resp(401, {"error": "wrong_pass"})
        who = data.get("who") if data.get("who") in WHO else "heart"
        tok, exp = _make_token(who)
        return _resp(200, {"token": tok, "exp": exp, "who": who})

    hdrs = {k.lower(): v for k, v in (event.get("headers") or {}).items()}
    auth = hdrs.get("authorization", "")
    who = _check_token(auth[7:]) if auth.startswith("Bearer ") else None
    if not who:
        return _resp(401, {"error": "login"})

    if path == "/pins":
        if method == "GET":
            return _resp(200, _pins_state())
        return _pins_op(data, who)

    if path == "/kv":
        if method == "GET":
            return _resp(200, _kv_state())
        return _kv_set(data, who)

    if path == "/list":
        items, kw = [], {"TableName": TABLE, "KeyConditionExpression": "pk = :p",
                         "ExpressionAttributeValues": {":p": {"S": "photo"}}}
        while True:
            r = ddb.query(**kw)
            items += r.get("Items", [])
            if "LastEvaluatedKey" not in r:
                break
            kw["ExclusiveStartKey"] = r["LastEvaluatedKey"]
        return _resp(200, {"photos": [_item_to_photo(i) for i in items], "ttl": GET_TTL})

    if path == "/sign":
        types = data.get("types") or []
        if not isinstance(types, list) or not 1 <= len(types) <= 20:
            return _resp(400, {"error": "count"})
        cnt = ddb.query(TableName=TABLE, KeyConditionExpression="pk = :p", Select="COUNT",
                        ExpressionAttributeValues={":p": {"S": "photo"}}).get("Count", 0)
        if cnt + len(types) > MAX_PHOTOS:
            return _resp(429, {"error": "full"})
        out = []
        for t in types:
            ext = TYPES.get(t)
            if not ext:
                return _resp(400, {"error": "type", "type": str(t)[:40]})
            pid = "%013d-%s" % (int(time.time() * 1000), secrets.token_hex(4))
            post = {}
            for kind, key, ctype, mx in (("orig", "orig/%s.%s" % (pid, ext), t, MAX_BYTES),
                                         ("web", "web/%s.jpg" % pid, "image/jpeg", 8 * 1024 * 1024),
                                         ("th", "th/%s.jpg" % pid, "image/jpeg", 1024 * 1024)):
                post[kind] = s3.generate_presigned_post(
                    BUCKET, key, Fields={"Content-Type": ctype, "Cache-Control": "private, max-age=31536000, immutable"},
                    Conditions=[{"Content-Type": ctype}, {"Cache-Control": "private, max-age=31536000, immutable"},
                                ["content-length-range", 1, mx]], ExpiresIn=900)
            out.append({"id": pid, "ext": ext, "post": post})
        return _resp(200, {"items": out})

    pid = str(data.get("id", ""))
    if not ID_RE.match(pid):
        return _resp(400, {"error": "id"})

    if path == "/save":
        try:
            s3.head_object(Bucket=BUCKET, Key="web/%s.jpg" % pid)
            s3.head_object(Bucket=BUCKET, Key="th/%s.jpg" % pid)
        except ClientError:
            return _resp(409, {"error": "not_uploaded"})
        meta = _clean_meta(data.get("meta") or {})
        if _get(pid):
            return _resp(409, {"error": "exists"})
        _put(pid, who, meta)
        return _resp(200, {"photo": _item_to_photo(_get(pid))})

    it = _get(pid)
    if not it:
        return _resp(404, {"error": "not_found"})
    meta = json.loads(it["meta"]["S"])

    if path == "/update":
        patch = _clean_meta({k: data[k] for k in ("day", "place", "cap") if k in data})
        meta.update(patch)
        if "cap" in data and not patch.get("cap"):
            meta.pop("cap", None)
        if "fav" in data:
            if data["fav"] is True:
                meta["fav"] = True
            else:
                meta.pop("fav", None)
        _put(pid, it.get("who", {}).get("S", who), meta)
        return _resp(200, {"photo": _item_to_photo(_get(pid))})

    if path == "/orig":
        ext = meta.get("ext") or "jpg"
        return _resp(200, {"url": _url("orig/%s.%s" % (pid, ext), download="japan2027-%s.%s" % (pid, ext))})

    if path == "/delete":
        ext = meta.get("ext") or "jpg"
        s3.delete_objects(Bucket=BUCKET, Delete={"Objects": [{"Key": "orig/%s.%s" % (pid, ext)},
                                                             {"Key": "web/%s.jpg" % pid}, {"Key": "th/%s.jpg" % pid}]})
        ddb.delete_item(TableName=TABLE, Key={"pk": {"S": "photo"}, "sk": {"S": pid}})
        return _resp(200, {"ok": True})

    return _resp(404, {"error": "route"})
