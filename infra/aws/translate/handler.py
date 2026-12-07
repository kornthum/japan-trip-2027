"""Thai <-> Japanese translate proxy for the Japan 2027 trip site.

Lambda Function URL (CORS limited to the site). No keys in the browser.
Guards: max 300 chars per request, daily character cap in DynamoDB.
"""
import json, os, time, datetime
import boto3
from botocore.exceptions import ClientError

TABLE = os.environ["USAGE_TABLE"]
DAILY_CAP = int(os.environ.get("DAILY_CHAR_CAP", "20000"))
MAX_LEN = int(os.environ.get("MAX_CHARS", "300"))
ALLOWED = {("th", "ja"), ("ja", "th")}

tr = boto3.client("translate")
ddb = boto3.client("dynamodb")


def _resp(code, body):
    return {"statusCode": code, "headers": {"content-type": "application/json"},
            "body": json.dumps(body, ensure_ascii=False)}


def handler(event, context):
    if event.get("requestContext", {}).get("http", {}).get("method") != "POST":
        return _resp(405, {"error": "method"})
    try:
        raw = event.get("body") or "{}"
        if event.get("isBase64Encoded"):
            import base64
            raw = base64.b64decode(raw).decode("utf-8")
        data = json.loads(raw)
        text = str(data.get("text", "")).strip()
        src, dst = str(data.get("from", "")), str(data.get("to", ""))
    except Exception:
        return _resp(400, {"error": "bad_json"})
    if (src, dst) not in ALLOWED:
        return _resp(400, {"error": "lang"})
    if not text:
        return _resp(400, {"error": "empty"})
    if len(text) > MAX_LEN:
        return _resp(413, {"error": "too_long", "max": MAX_LEN})

    day = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d")
    try:
        ddb.update_item(
            TableName=TABLE, Key={"day": {"S": day}},
            UpdateExpression="ADD chars :n SET expires = :e",
            ConditionExpression="attribute_not_exists(chars) OR chars <= :lim",
            ExpressionAttributeValues={":n": {"N": str(len(text))},
                                       ":lim": {"N": str(DAILY_CAP - len(text))},
                                       ":e": {"N": str(int(time.time()) + 40 * 86400)}})
    except ClientError as e:
        if e.response["Error"]["Code"] == "ConditionalCheckFailedException":
            return _resp(429, {"error": "daily_cap"})
        raise

    kw = {"Settings": {"Formality": "FORMAL"}} if dst == "ja" else {}
    out = tr.translate_text(Text=text, SourceLanguageCode=src, TargetLanguageCode=dst, **kw)
    return _resp(200, {"text": out["TranslatedText"]})
