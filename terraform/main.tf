provider "aws" {
  region = "us-east-1"
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-backups"
  acl    = "private"
}

resource "aws_rds_cluster" "app_db" {
  cluster_identifier      = "enterprise-app-db"
  engine                  = "aurora-postgresql"
  master_username         = "admin"
  master_password         = "${var.db_password}"
  backup_retention_period = 5
  preferred_backup_window = "07:00-09:00"
}

resource "aws_eks_cluster" "enterprise_cluster" {
  name     = "enterprise-app-cluster"
  role_arn = aws_iam_role.eks_role.arn
  vpc_config {
    subnet_ids = aws_subnet.app_subnet[*].id
  }
}