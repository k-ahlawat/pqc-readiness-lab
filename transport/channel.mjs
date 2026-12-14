// Duplex pipes keep all traffic in memory. No ports, files or DNS lookups.
import { Duplex, PassThrough } from "node:stream"
import { TLSSocket, connect, createSecureContext } from "node:tls"
import forge from "node-forge"
import { once } from "node:events"

const pair = forge.pki.rsa.generateKeyPair(2048)
const cert = forge.pki.createCertificate()
cert.publicKey = pair.publicKey
cert.serialNumber = "02"
cert.validity.notAfter = new Date(Date.now() + 86400000)
cert.setSubject([{name:"commonName",value:"lab.invalid"}])
cert.setIssuer(cert.subject.attributes)
cert.setExtensions([{name:"subjectAltName", altNames:[{type:2,value:"lab.invalid"}]}])
cert.sign(pair.privateKey, forge.md.sha256.create())
const identity = {key:forge.pki.privateKeyToPem(pair.privateKey),cert:forge.pki.certificateToPem(cert)}

export async function send(payload, client, server, mutual=false) {
  const a = new PassThrough(), b = new PassThrough()
  const service = new TLSSocket(Duplex.from({readable:a,writable:b}), {
    secureContext:createSecureContext({...identity,ca:identity.cert,minVersion:"TLSv1.3",...server}),
    isServer:true,requestCert:mutual,rejectUnauthorized:true
  })
  const receiver = once(service,"data")
  const sender = connect({
    socket:Duplex.from({readable:b,writable:a}),servername:"lab.invalid",
    ca:identity.cert,minVersion:"TLSv1.3",...(mutual ? identity : {}),...client
  })
  try {
    await once(sender,"secureConnect")
    sender.write(payload)
    const [data] = await receiver
    if (mutual && !service.getPeerCertificate().raw) throw Error("Missing client certificate")
    if (!data.equals(payload)) throw Error("Delivery failed")
    console.log("Delivered bytes",data.length,sender.getProtocol(),sender.getEphemeralKeyInfo()?.name)
  } finally {
    sender.end()
    service.end()
  }
}
