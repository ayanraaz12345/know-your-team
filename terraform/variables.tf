variable "aws_region" {
  default = "us-east-1"
}

variable "cluster_name" {
  default = "know-your-team"
}

variable "environment" {
  default = "production"
}

variable "node_instance_type" {
  default = "t3.medium"
}

variable "node_min" {
  default = 1
}

variable "node_max" {
  default = 4
}

variable "node_desired" {
  default = 2
}

variable "db_username" {
  default = "kytuser"
}

variable "db_password" {
  default   = "kytpassword123"
  sensitive = true
}

variable "db_name" {
  default = "knowyourteam"
}