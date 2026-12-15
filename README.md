# Checkout pricing service (Formatio AI SRE demo)

Minimal root-path Node.js / Express service for testing Formatio Railpack automatic OpenTelemetry tracing, `Line`-confidence suspect commits, and Automatic Fix PRs.

## Two-deploy verification flow

1. **Deployment 1 (clean baseline):** Deploy `main` on Formatio with Railpack and Tracing enabled. Confirm `GET /healthz` returns `200` and build logs include `formatio: tracing added with @formatio/otel-node`. Confirm **Organization › AI › Automatic fix PRs** is **`On`** and the Formatio GitHub App has **Contents: Read and write** and **Pull requests: Read and write**.
2. **Deployment 2 (1-line regression):** Run `./scripts/push-regression.sh` to commit and push `refactor: simplify cartTotal reducer` (`discount.js`) to `main`, then deploy the new commit so Formatio has a real commit range (`v1..v2`).
3. **Trigger:** Hit `GET /ai-sre/cart-total?empty=1`, wait ~1 minute (or click **`Fix`** in **Tools › Errors**), and inspect **Suspect commit**, AI advice, and the opened GitHub PR.
