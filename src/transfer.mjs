import { generateKeyPairSync, diffieHellman, hkdfSync } from "node:crypto"

export function newPeer() {
  return generateKeyPairSync("x25519")
}

export function transferKey(privateKey, publicKey) {
  const shared = diffieHellman({ privateKey, publicKey })
  return Buffer.from(hkdfSync("sha256", shared, "", "parcel-transfer-v1", 32))
}
