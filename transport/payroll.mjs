import { send } from "./channel.mjs"

// Desktop payroll export must remain confidential for seven years.
const policy = {ecdhCurve:"X25519MLKEM768"}
await send(Buffer.from("Demo payroll"), policy, policy)
