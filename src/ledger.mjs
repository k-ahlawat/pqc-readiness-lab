import { generateKeyPairSync, sign, verify } from "node:crypto"

const auditor = generateKeyPairSync("ml-dsa-65")
const statement = Buffer.from("Demo ledger")
const signature = sign(null, statement, auditor.privateKey)
if (!verify(null, statement, auditor.publicKey, signature)) throw Error("Bad statement")
console.log("Statement verified")
