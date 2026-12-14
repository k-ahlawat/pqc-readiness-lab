import {readFileSync} from "node:fs"
import {send} from "./channel.mjs"

// Load the same listener definition as Terraform, without applying resources.
const config = JSON.parse(readFileSync(new URL("../deploy/receipts.tf.json",import.meta.url)))
const listener = config.locals.receipts_listener
const policy = {minVersion:listener.protocol,ecdhCurve:listener.supported_groups.join(":")}
console.log("Receipt delivery",listener.route)
await send(Buffer.from("Private ten-year receipt"),{},policy)
