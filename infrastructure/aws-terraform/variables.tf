# ByLian Gadget - Infrastructure Variables
# Standard: Decentralized Configuration

variable "aws_region" {
  description = "Target region for ByLian Sovereignty"
  type        = string
  default     = "ap-southeast-3" # Jakarta
}

variable "db_password" {
  description = "Master password for Singularity Ledger"
  type        = string
  sensitive   = true
}

variable "public_subnets" {
  description = "Public entry points for Edge logic"
  type        = list(string)
}

variable "eks_role_arn" {
  description = "IAM Role for EKS Cluster Control Plane"
  type        = string
}

variable "kms_key_arn" {
  description = "Encryption key for Quantum-Resistant Storage"
  type        = string
}
