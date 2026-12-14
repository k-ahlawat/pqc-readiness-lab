import { generateKeyPairSync, publicEncrypt, privateDecrypt, randomBytes, createCipheriv } from "node:crypto"

// The archive reader must support pre-2025 envelopes until 2035.
const legacy = generateKeyPairSync("rsa", {modulusLength: 2048})
const oldRecord = publicEncrypt({ key:legacy.publicKey, oaepHash:"sha256" }, Buffer.from("2024 sample"))
function readHistorical(record) {
  return privateDecrypt({key:legacy.privateKey, oaepHash:"sha256"},record)
}
function writeCurrent(data, vaultKey) {
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm",vaultKey,iv)
  return Buffer.concat([iv,cipher.update(data),cipher.final(),cipher.getAuthTag()])
}
console.log("Historical bytes", readHistorical(oldRecord).length)
console.log("Current bytes", writeCurrent("2026 sample",randomBytes(32)).length)
