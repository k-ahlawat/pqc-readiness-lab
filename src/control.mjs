import { createHmac } from "node:crypto"

export function authenticateTransfer(bytes, key) {
  return createHmac("sha256", key).update(bytes).digest("hex")
}
