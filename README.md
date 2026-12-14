# Parcel Vault

An intentionally insecure offline lab for CodeRabbit Deep Scan. **Do not deploy or use with real data.** All inputs are synthetic. Use Node 22 or newer and run `npm ci --ignore-scripts` to install the pinned TweetNaCl receiver dependency. Run `npm test` for a smoke test or `npm start` to create a sample parcel in memory. Neither command needs credentials, cloud resources or network access.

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
