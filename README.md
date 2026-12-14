# Parcel Vault

An intentionally insecure offline lab for CodeRabbit Deep Scan. **Do not deploy or use with real data.** All inputs are synthetic. Use the Node version in `.nvmrc` and run `npm ci --ignore-scripts`. Run `npm test` for smoke tests, `npm start` for one parcel, or `npm run workloads` for all current Node jobs. After installation, these commands need no credentials, cloud resources or network access.

Each file imported by `src/workloads.mjs` represents an independent application or customer workflow. TLS sessions use paired in-memory streams and a temporary test certificate. The payment contract is fictional. The local office exporter has a separate runtime pin in `deploy/legacy-client`. The reporting image uses system OpenSSL. The Python warehouse runs with `python warehouse/sync.py` after installing `requirements.txt` in an isolated environment.

The local receipts listener reads the Terraform JSON policy directly. The payment client runs against an in-memory provider configured from the sample contract. The offline installer pipeline runs via `npm run installer` with OpenSSL and tar. It produces and verifies an installer in temporary storage. No cloud resources or GitHub Actions are used.

Confidentiality requirements apply to the contents of the warehouse archive and report uploads for ten years. No additional protection is assumed beyond the mechanisms in these examples. The lab shortens storage to the lifetime of each demo process.

## Operating assumptions

The sample archive stores tax receipts for ten years. A single archive recipient holds the decryption key. The sender and recipient use a separate agreement for each transfer. The release signer is pinned by the desktop and kiosk clients for five years. The reporting job prints the demo customer's details to its internal logs. Keys are generated fresh for the local demonstration.

The example ingress represents managed TLS termination. The repository does not include the operator's TLS policy. The reserved hostname and certificate label are placeholders. Never apply this manifest.

## Review checklist

| Path | What to check |
| --- | --- |
| src/archive.mjs | Long-lived receipt encryption and recipient key wrapping |
| src/transfer.mjs | Ephemeral key agreement |
| src/releases.mjs | A signing key trusted by two clients |
| src/report.mjs | Predictable access codes, sensitive log output and a weak integrity check |
| deploy/edge.yaml | A deployment check whose outcome depends on the operator |
| src/control.mjs | Symmetric authentication, outside the public-key migration scope |

The checklist describes the examples. Exact findings and severity depend on the reviewer. A single migration can cover multiple call sites.
