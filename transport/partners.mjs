import { send } from "./channel.mjs"

// Both partner generations still receive the same private statements.
for (const partner of ["X25519MLKEM768", "X25519"]) {
  await send(Buffer.from("Demo statement"), {ecdhCurve:"X25519MLKEM768:X25519"}, {ecdhCurve:partner})
}
