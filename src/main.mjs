import { generateKeyPairSync } from "node:crypto"
import { sealReceipt } from "./archive.mjs"
import { newPeer, transferKey, receiveKey } from "./transfer.mjs"
import { signRelease, verifyRelease } from "./releases.mjs"
import { issuePickup, receiptDigest, acceptReceipt } from "./report.mjs"
import { authenticateTransfer } from "./control.mjs"

const receipt = { email: "example@example.invalid", taxId: "DEMO-0000", amount: 35 }
const recipient = generateKeyPairSync("rsa", { modulusLength: 2048 })
const publisher = generateKeyPairSync("rsa", { modulusLength: 2048 })
const parcel = sealReceipt(receipt, recipient.publicKey)
const sender = newPeer()
const receiver = newPeer()
const key = transferKey(sender.privateKey, receiver.publicKey)
const manifest = JSON.stringify({ version: "1.0", digest: receiptDigest(receipt) })
const signature = signRelease(manifest, publisher.privateKey)
for (const client of ["desktop", "kiosk"]) {
  if (!verifyRelease(manifest, signature, publisher.publicKey)) throw Error(client)
}
if (!acceptReceipt(receipt, JSON.parse(manifest).digest)) throw Error("Invalid receipt")
issuePickup(receipt)
const tag = authenticateTransfer(parcel.data, key)
const received = receiveKey(receiver.privateKey, sender.publicKey)
if (authenticateTransfer(parcel.data, received) !== tag) throw Error("Transfer rejected")
console.log("Transfer tag", tag)
