"""Send a confidential ten-year report across paired in-memory TLS endpoints."""
import ssl
import subprocess
from tempfile import TemporaryDirectory
from pathlib import Path

client = ssl.create_default_context()
server = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
client.minimum_version = server.minimum_version = ssl.TLSVersion.TLSv1_3
with TemporaryDirectory() as directory:
    cert, key = Path(directory)/"cert.pem", Path(directory)/"key.pem"
    subprocess.run(["openssl","req","-x509","-newkey","rsa:2048","-nodes","-days","1",
                    "-subj","/CN=reports.example.invalid","-addext","subjectAltName=DNS:reports.example.invalid",
                    "-out",str(cert),"-keyout",str(key)],check=True,stderr=subprocess.DEVNULL)
    client.load_verify_locations(cafile=str(cert))
    server.load_cert_chain(cert,key)

requests, replies = ssl.MemoryBIO(), ssl.MemoryBIO()
exporter = client.wrap_bio(replies,requests,server_hostname="reports.example.invalid")
storage = server.wrap_bio(requests,replies,server_side=True)
for _ in range(8):
    for peer in (exporter,storage):
        try:
            peer.do_handshake()
        except ssl.SSLWantReadError:
            pass
    if exporter.version() and storage.version():
        break
else:
    raise RuntimeError("Incomplete report channel")
exporter.write(b"Private audit report")
if storage.read(1024) != b"Private audit report":
    raise RuntimeError("Missing report")
print("Report received",ssl.OPENSSL_VERSION,exporter.version())
