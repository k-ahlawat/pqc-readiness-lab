import { generateKeyPairSync, diffieHellman, hkdfSync } from "node:crypto"
import nacl from "tweetnacl"

export function newPeer() {
  return generateKeyPairSync("x25519")
}

export function transferKey(privateKey, publicKey) {
  const shared = diffieHellman({ privateKey, publicKey })
  return Buffer.from(hkdfSync("sha256", shared, "", "parcel-transfer-v1", 32))
}

// The receiving client uses a separate implementation of the agreement.
export function receiveKey(privateKey, publicKey) {
  const { d } = privateKey.export({ format: "jwk" })
  const { x } = publicKey.export({ format: "jwk" })
  const shared = nacl.scalarMult(Buffer.from(d, "base64url"), Buffer.from(x, "base64url"))
  return Buffer.from(hkdfSync("sha256", shared, "", "parcel-transfer-v1", 32))
}
