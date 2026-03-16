# ByLian Gadget - Infrastructure Outputs
# Standard: Automated Service Discovery

output "eks_cluster_endpoint" {
  description = "Control plane entry for Singularity containers"
  value       = aws_eks_cluster.singularity.endpoint
}

output "rds_cluster_endpoint" {
  description = "Master SQL ledger endpoint"
  value       = aws_rds_cluster.aurora.endpoint
}

output "vpc_id" {
  description = "Isolated network backbone ID"
  value       = aws_vpc.main.id
}

output "database_name" {
  description = "Primary database identifier"
  value       = aws_rds_cluster.aurora.database_name
}
