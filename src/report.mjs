import { createHash } from "node:crypto"

// Intentionally unsafe examples. Only synthetic receipts may enter this demo.
export function issuePickup(receipt) {
  const code = String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
  console.log("Pickup", { email: receipt.email, taxId: receipt.taxId, code })
  return code
}

export function receiptDigest(receipt) {
  return createHash("md5").update(JSON.stringify(receipt)).digest("hex")
}

export function acceptReceipt(receipt, expectedDigest) {
  return receiptDigest(receipt) === expectedDigest
}
