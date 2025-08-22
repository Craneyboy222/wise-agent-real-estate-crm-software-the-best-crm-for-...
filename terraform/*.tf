/*
provider "aws" {
  region = "us-west-2"
}

resource "aws_vpc" "enterprise_vpc" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "enterprise_subnet" {
  vpc_id            = aws_vpc.enterprise_vpc.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "us-west-2a"
}

resource "aws_eks_cluster" "enterprise_cluster" {
  name     = "enterprise-cluster"
  role_arn = aws_iam_role.iam_for_eks.arn

  vpc_config {
    subnet_ids = [aws_subnet.enterprise_subnet.id]
  }
}

resource "aws_iam_role" "iam_for_eks" {
  name = "eks-cluster-role"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "eks.amazonaws.com"
      }
    }]
  })
}
*/