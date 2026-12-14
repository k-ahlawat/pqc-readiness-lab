import { randomBytes, createCipheriv, publicEncrypt, constants } from "node:crypto"

// Recipients must be able to read archived receipts for ten years.
export function sealReceipt(receipt, recipient) {
  const key = randomBytes(32)
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", key, iv)
  const data = Buffer.concat([cipher.update(JSON.stringify(receipt)), cipher.final()])
  const wrapped = publicEncrypt({
    key: recipient, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256"
  }, key)
  return { data, iv, tag: cipher.getAuthTag(), wrapped }
}
