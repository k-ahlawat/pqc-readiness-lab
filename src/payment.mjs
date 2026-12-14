import { readFileSync } from "node:fs"
const agreement = JSON.parse(readFileSync(new URL("../deploy/payment-provider.json",import.meta.url)))
const exportJob = {recipient:agreement.endpoint, groups:agreement.providerAttestation.supportedKeyExchangeGroups, body:"Synthetic dispute"}
console.log("Queued offline payment export", exportJob.recipient, exportJob.groups)
