import { send } from "./channel.mjs"

// Client keeps its runtime defaults. The receiver only accepts the agreed hybrid group.
await send(Buffer.from("Demo audit event"), {}, {ecdhCurve:"X25519MLKEM768"})
