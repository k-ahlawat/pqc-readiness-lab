import { readFileSync } from "node:fs"
import { send } from "../transport/channel.mjs"
const contract = JSON.parse(readFileSync(new URL("../deploy/payment-provider.json",import.meta.url)))
// The provider controls its endpoint. Reproduce the attested policy on the in-memory peer.
const provider = {ecdhCurve:contract.providerAttestation.supportedKeyExchangeGroups.join(":")}
console.log("Sending dispute to",contract.endpoint)
await send(Buffer.from("Synthetic dispute"), {}, provider)
