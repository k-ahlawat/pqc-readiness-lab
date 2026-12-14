import { send } from "./channel.mjs"
import { generateKeyPairSync, publicEncrypt } from "node:crypto"

// The settlement provider retains the application envelope for seven years.
const bank = generateKeyPairSync("rsa", {modulusLength:2048})
const envelope = publicEncrypt({key:bank.publicKey,oaepHash:"sha256"},Buffer.from("Settlement"))
await send(envelope, {ecdhCurve:"X25519MLKEM768"}, {ecdhCurve:"X25519MLKEM768"})
