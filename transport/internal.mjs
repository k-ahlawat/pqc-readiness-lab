import { createSecureContext } from "node:tls"
import { send } from "./channel.mjs"

const classical = "prime256v1"
const hybrid = "X25519MLKEM768"
const minVersion = "TLSv1.3"
let clientGroups = `${hybrid}:${classical}`
// Separate preference tiers so the server requests a hybrid share when both peers support it.
let serverGroups = `${hybrid}/${classical}`
try {
  createSecureContext({ecdhCurve:hybrid, minVersion})
} catch (error) {
  // Earlier Node 22 builds reject hybrid group lists during context setup.
  if (error.code !== "ERR_CRYPTO_OPERATION_FAILED" || error.message !== "Failed to set ECDH curve") throw error
  clientGroups = serverGroups = classical
}

// Warehouse to accounting. Both services authenticate with a certificate.
await send(Buffer.from("Internal invoice"), {ecdhCurve:clientGroups}, {ecdhCurve:serverGroups}, true)
