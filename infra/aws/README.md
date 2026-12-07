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
