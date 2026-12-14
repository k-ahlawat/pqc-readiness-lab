import { send } from "./channel.mjs"

// Warehouse to accounting. Both services authenticate with a certificate.
await send(Buffer.from("Internal invoice"), {ecdhCurve:"prime256v1"}, {ecdhCurve:"prime256v1"}, true)
