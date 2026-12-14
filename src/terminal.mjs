import forge from "node-forge"

// Receipt printers pin their pairing certificate for three years.
const keys = forge.pki.rsa.generateKeyPair(2048)
const certificate = forge.pki.createCertificate()
certificate.publicKey = keys.publicKey
certificate.serialNumber = "01"
certificate.validity.notAfter.setFullYear(certificate.validity.notBefore.getFullYear() + 3)
const name = [{ name: "commonName", value: "printer.example.invalid" }]
certificate.setIssuer(name)
certificate.setSubject(name)
certificate.sign(keys.privateKey, forge.md.sha256.create())
console.log("Printer certificate bytes", forge.pki.certificateToPem(certificate).length)
