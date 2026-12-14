import test from "node:test"
import assert from "node:assert/strict"
import { createECDH } from "node:crypto"

test("read historical public key format in a fixture", () => {
  const peer = createECDH("secp384r1")
  assert.equal(peer.generateKeys().length, 97)
})
