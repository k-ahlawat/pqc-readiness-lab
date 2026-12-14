import nacl from "tweetnacl"
import { randomBytes } from "node:crypto"

// Private shipping labels go to couriers and stay confidential for three years.
const sender = nacl.box.keyPair()
const courier = nacl.box.keyPair()
const nonce = randomBytes(nacl.box.nonceLength)
const packet = nacl.box(Buffer.from("Demo address"), nonce, courier.publicKey, sender.secretKey)
const label = nacl.box.open(packet, nonce, sender.publicKey, courier.secretKey)
if (!label || Buffer.from(label).toString() !== "Demo address") throw Error("Bad label")
console.log("Shipping label bytes", packet.length)
