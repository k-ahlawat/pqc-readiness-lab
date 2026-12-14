# Offline policy model only. No resources or provider connections.
locals {
  receipts_listener = {
    port = 443
    protocol = "TLSv1.3"
    supported_groups = ["X25519", "secp256r1"]
    route = "private-receipts.example.invalid"
  }
}
output "receipts_listener" { value = local.receipts_listener }
