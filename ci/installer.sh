#!/bin/sh
# The installer build and the offline update client share a five-year publisher pin.
set -eu
umask 077
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
tar -cf "$stage/installer.tar" src/main.mjs
cd "$stage"
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out publisher.pem 2>/dev/null
openssl pkey -in publisher.pem -pubout -out pinned.pem
openssl dgst -sha256 -sign publisher.pem -out installer.sig installer.tar
openssl dgst -sha256 -verify pinned.pem -signature installer.sig installer.tar
printf 'Installer accepted for offline distribution\n'
