"""Offline warehouse pair. The live design derives a key per inventory sync."""
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os


def session(local, peer):
    shared = local.exchange(peer.public_key())
    return AESGCM(HKDF(algorithm=hashes.SHA256(), length=32, salt=None, info=b"stock").derive(shared))


if __name__ == "__main__":
    a, b = X25519PrivateKey.generate(), X25519PrivateKey.generate()
    nonce = os.urandom(12)
    stock = session(a, b).encrypt(nonce, b"sample stock", None)
    # The retention unit keeps the public transcripts and encrypted inventory for ten years.
    # Both warehouses use this single protection layer for the retained record.
    from tempfile import TemporaryDirectory
    from pathlib import Path
    with TemporaryDirectory() as archive:
        path = Path(archive) / "stock.bin"
        path.write_bytes(a.public_key().public_bytes_raw() + b.public_key().public_bytes_raw() + nonce + stock)
        stored = path.read_bytes()
        assert session(b, a).decrypt(stored[64:76], stored[76:], None) == b"sample stock"
