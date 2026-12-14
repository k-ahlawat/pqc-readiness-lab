"""Report exporter uses the image's system OpenSSL and its default groups."""
import ssl

context = ssl.create_default_context()
context.minimum_version = ssl.TLSVersion.TLSv1_3
outgoing = ssl.MemoryBIO()
connection = context.wrap_bio(ssl.MemoryBIO(), outgoing, server_hostname="reports.example.invalid")
try:
    connection.do_handshake()
except ssl.SSLWantReadError:
    print("Report upload client hello", ssl.OPENSSL_VERSION, outgoing.pending)
