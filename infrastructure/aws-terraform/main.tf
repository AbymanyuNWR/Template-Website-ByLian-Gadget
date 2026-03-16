# ByLian Gadget - Abyssal Infrastructure (Step 1)
# Standard: Multi-AZ High-Availability Sovereignty

provider "aws" {
  region = var.aws_region
}

# 1. VPC CONFIGURATION
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true
  tags = { Name = "bylian-vpc-singularity" }
}

# 2. EKS CLUSTER (Orchestrator)
resource "aws_eks_cluster" "singularity" {
  name     = "bylian-cluster"
  role_arn = var.eks_role_arn

  vpc_config {
    subnet_ids = var.public_subnets
  }
}

# 3. DATABASE (RDS Aurora)
resource "aws_rds_cluster" "aurora" {
  cluster_identifier      = "bylian-db-cluster"
  engine                  = "aurora-postgresql"
  database_name           = "bylian_production"
  master_username         = "bylian_admin"
  master_password         = var.db_password
  backup_retention_period = 30
  preferred_backup_window = "07:00-09:00"
  storage_encrypted      = true
  kms_key_id             = var.kms_key_arn
}

resource "aws_rds_cluster_instance" "cluster_instances" {
  count              = 3
  identifier         = "bylian-db-instance-${count.index}"
  cluster_identifier = aws_rds_cluster.aurora.id
  instance_class     = "db.r5.xlarge"
  engine             = aws_rds_cluster.aurora.engine
  engine_version     = aws_rds_cluster.aurora.engine_version
}
