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
    assert session(b, a).decrypt(nonce, stock, None) == b"sample stock"
