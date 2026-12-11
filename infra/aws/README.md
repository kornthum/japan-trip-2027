# AWS change log (account 205346658827, ap-southeast-1, tags project=japan-trip-2027 env=sandbox)

## 2026-12-07 · Thai ⇄ Japanese translator (v10)
Created (all verified as HeartOutAdmin @ 205346658827):
- IAM role `japan-trip-2027-translate-role` — inline policy `translate-minimal`: translate:TranslateText, dynamodb:UpdateItem on the usage table, logs:CreateLogStream/PutLogEvents on its own log group.
- DynamoDB `japan-trip-2027-translate-usage` (on-demand, TTL `expires`) — daily character counter, key `day` (JST date).
- Log group `/aws/lambda/japan-trip-2027-translate` (14-day retention). Handler does not log user text.
- Lambda `japan-trip-2027-translate` (python3.13 arm64, 128 MB, 10 s). Code: `infra/aws/translate/handler.py`. Env: DAILY_CHAR_CAP=20000, MAX_CHARS=300.
- Function URL (auth NONE) https://nymo4msrcq2g2pi45vcotpod2q0lvlxj.lambda-url.ap-southeast-1.on.aws/ — CORS origin only https://d37mewgljczhll.cloudfront.net, POST only. Permissions: InvokeFunctionUrl + InvokeFunction (InvokedViaFunctionUrl) for `*`.
- Budget `japan-trip-2027-translate-5usd` (Service = Amazon Translate, monthly 5 USD; email at 20% actual, 100% actual, 100% forecast). Account-wide `heartout-account-monthly-5usd` also exists.
Not done: reserved concurrency (account limit is 10, AWS refuses). The daily cap is the cost guard: worst case 20,000 chars/day ≈ 0.30 USD/day.
Pricing checked 2026-12-07: 15 USD per million characters; free tier 2M chars/month for 12 months (if the account is eligible).
Deploy code: zip handler.py, PUT to a temp S3 key, UpdateFunctionCode from S3, delete the temp key.

Teardown: delete Function URL + Lambda, log group, DynamoDB table, IAM role (inline policy first), budget.

## 2026-12-11 · Private shared gallery + shared pins/notes/bookings (v11, branch `gallery`)
Planned (create only after Heart's yes — given 11 Dec 2026 on the decision card "สร้างเลย เก็บไฟล์ต้นฉบับด้วย"):
- S3 `japan-trip-2027-photos-205346658827` — Block Public Access (all 4), BucketOwnerEnforced, SSE-S3, versioning on, lifecycle: noncurrent versions expire after 30 days, abort incomplete multipart after 1 day. CORS: origin https://d37mewgljczhll.cloudfront.net, GET/POST. Bucket policy denies non-TLS. Not behind CloudFront: the browser only gets 1 h presigned GET links and 15 min presigned POSTs (size-limited) from the Lambda.
  Keys: `orig/<id>.<ext>` full original, `web/<id>.jpg` 2048 px, `th/<id>.jpg` 480 px.
- DynamoDB `japan-trip-2027-photos` (on-demand, pk/sk, TTL `expires`, PITR on). Items: `photo/<id>` (meta JSON), `PIN/<day>#<id>`, `kv/notes#<stop>`, `kv/bk#<id>`, `rev/pins`, `fail/<date>` (login-failure counter, 30/day).
- IAM role `japan-trip-2027-gallery-role` — s3 Get/Put/DeleteObject on the photo bucket only, dynamodb Get/Put/Update/Delete/Query on the table only, logs on its own group.
- Log group `/aws/lambda/japan-trip-2027-gallery` (14 days). Handler logs no photo data or passphrase.
- Lambda `japan-trip-2027-gallery` (python3.13 arm64, 256 MB, 15 s). Code `infra/aws/gallery/handler.py`. Env: PHOTO_BUCKET, PHOTO_TABLE, PASS_SALT, PASS_HASH (PBKDF2-SHA256 120k, lowercased trimmed passphrase), TOKEN_KEY (HMAC key for 90-day tokens).
- Function URL (auth NONE; app-level passphrase token) — CORS origin only the CloudFront domain, GET/POST, headers content-type, authorization.
- Budget `japan-trip-2027-gallery-2usd` (Service = Amazon Simple Storage Service, monthly 2 USD; email 50% actual, 100% forecast).
Cost estimate: ~1,500 photos with originals ≈ 7 GB ≈ 0.18 USD/month (S3 Standard ~0.025 USD/GB). Lambda/DynamoDB/requests within free tier.
Change passphrase: compute new salt/hash, UpdateFunctionConfiguration env; rotate TOKEN_KEY to sign everyone out.
Teardown (deletes all photos — download first): empty bucket incl. all versions, delete bucket, Function URL + Lambda, log group, table, role (inline policy first), budget.
