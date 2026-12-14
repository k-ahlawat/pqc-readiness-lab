import { generateKeyPairSync, sign, verify, createVerify } from "node:crypto"

// Updated issuer ships two signatures. The offline reader still trusts its original pin.
const modern = generateKeyPairSync("ml-dsa-65")
const original = generateKeyPairSync("ec", {namedCurve:"prime256v1"})
const data = Buffer.from("Demo license through 2035")
const license = {
  current: sign(null, data, modern.privateKey),
  legacy: sign("sha256", data, original.privateKey)
}
function kioskAccepts(record) {
  return createVerify("SHA256").update(data).verify(original.publicKey, record.legacy)
}
// Two independent consumers. The old kiosk receives only its original field.
const kioskEnabled = kioskAccepts({legacy:license.legacy})
console.log("Kiosk feature access", kioskEnabled)
const mobileEnabled = verify(null, data, modern.publicKey, license.current)
console.log("Mobile feature access", mobileEnabled)
