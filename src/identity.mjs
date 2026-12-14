import {generateKeyPairSync,createSign,createVerify} from "node:crypto"

// All three applications trust the same employee identity provider.
const issuer = generateKeyPairSync("rsa",{modulusLength:3072})
const assertion = Buffer.from("Synthetic employee")
const signature = createSign("RSA-SHA256").update(assertion).sign(issuer.privateKey)
const pins = new Map(["payroll","billing","fulfillment"].map(name => [name,issuer.publicKey]))
for (const [app, pin] of pins) {
  if (!createVerify("RSA-SHA256").update(assertion).verify(pin,signature)) throw Error(app)
  console.log("Signed in to",app)
}
