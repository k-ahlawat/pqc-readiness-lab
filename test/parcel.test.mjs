import test from "node:test"
import assert from "node:assert/strict"
import { generateKeyPairSync } from "node:crypto"
import { newPeer, transferKey, receiveKey } from "../src/transfer.mjs"
import { signRelease, verifyRelease } from "../src/releases.mjs"
import { sealReceipt } from "../src/archive.mjs"
import { authenticateTransfer } from "../src/control.mjs"
import { receiptDigest, acceptReceipt } from "../src/report.mjs"

test("clients check signatures and receipt integrity", () => {
  const publisher = generateKeyPairSync("rsa", { modulusLength: 2048 })
  const signature = signRelease("v1", publisher.privateKey)
  assert.ok(verifyRelease("v1", signature, publisher.publicKey))
  assert.ok(!verifyRelease("v2", signature, publisher.publicKey))
  assert.ok(acceptReceipt({id:1}, receiptDigest({id:1})))
  assert.ok(!acceptReceipt({id:2}, receiptDigest({id:1})))
})

test("both peers authenticate the encrypted parcel", () => {
  const recipient = generateKeyPairSync("rsa", { modulusLength: 2048 })
  const {data, wrapped} = sealReceipt({id:1}, recipient.publicKey)
  assert.equal(wrapped.length, 256)
  const a = newPeer()
  const b = newPeer()
  assert.equal(authenticateTransfer(data, transferKey(a.privateKey,b.publicKey)),
    authenticateTransfer(data, receiveKey(b.privateKey,a.publicKey)))
})
