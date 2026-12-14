import { send } from "../../transport/channel.mjs"
// Branch offices use their own pinned runtime and its default TLS groups.
await send(Buffer.from("Private branch report"), {}, {})
