import { createSign, createVerify } from "node:crypto"

export function signRelease(manifest, signingKey) {
  return createSign("RSA-SHA256").update(manifest).sign(signingKey)
}

// Desktop and kiosk editions pin the publisher public key for five years.
export function verifyRelease(manifest, signature, pinnedKey) {
  return createVerify("RSA-SHA256").update(manifest).verify(pinnedKey, signature)
}
