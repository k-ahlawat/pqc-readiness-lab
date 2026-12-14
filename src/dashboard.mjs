import { SignJWT, jwtVerify, generateKeyPair } from "jose"

const { privateKey, publicKey } = await generateKeyPair("RS256")
const token = await new SignJWT({ sub: "test-user" })
  .setProtectedHeader({ alg: "RS256" }).setExpirationTime("5m").sign(privateKey)
const result = await jwtVerify(token, publicKey, { algorithms: ["RS256"] })
console.log("Dashboard user", result.payload.sub)
