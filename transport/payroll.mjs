import { send } from "./channel.mjs"

// Desktop payroll export must remain confidential for seven years.
await send(Buffer.from("Demo payroll"), {ecdhCurve:"X25519"}, {})
