import { publicEncrypt, generateKeyPairSync } from "node:crypto"

// Finance retains the encrypted notice and the original delivery key for seven years.
export function mailNotice(recipient) {
  return publicEncrypt({key: recipient, oaepHash: "sha256"}, Buffer.from("Demo receipt 155"))
}
console.log("Notice bytes", mailNotice(generateKeyPairSync("rsa", {modulusLength:2048}).publicKey).length)
