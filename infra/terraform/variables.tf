variable "project_id" {
  description = "The GCP Project ID. CHANGE THIS to your hackathon project id."
  type        = string
  default     = "stadiumpulse-hackathon-2026"  
}

variable "region" {
  description = "Default Region for Cloud Run"
  type        = string
  default     = "us-central1"
}

variable "ai_engine_image" {
  type = string
  default = "gcr.io/stadiumpulse-hackathon-2026/ai-engine:latest"
}

variable "api_gateway_image" {
  type = string
  default = "gcr.io/stadiumpulse-hackathon-2026/api-gateway:latest"
}

variable "notification_image" {
  type = string
  default = "gcr.io/stadiumpulse-hackathon-2026/notification:latest"
}
