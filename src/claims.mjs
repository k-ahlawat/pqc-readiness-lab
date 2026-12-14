import sealed from "tweetnacl-sealedbox-js"

// The claims office publishes a recipient key. Claim files are retained for eight years.
export function sealClaim(key) {
  return sealed.seal(Buffer.from("Synthetic claim 442"), key)
}
// Public-only fixture for the offline recipient.
const recipient = Buffer.from("8520f0098930a754748b7ddcb43ef75a0dbf3a0d26381af4eba4a98eaa9b4e6a","hex")
console.log("Claim bytes", sealClaim(recipient).length)
