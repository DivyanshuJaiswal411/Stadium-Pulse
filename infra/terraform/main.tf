resource "google_cloud_run_v2_service" "ai_engine" {
  name     = "ai-engine"
  location = var.region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    containers {
      image = var.ai_engine_image
      ports {
        container_port = 8000
      }
      resources {
        limits = {
          cpu    = "2"
          memory = "2Gi"
        }
      }
    }
  }
}

resource "google_cloud_run_v2_service" "api_gateway" {
  name     = "api-gateway"
  location = var.region
  ingress  = "INGRESS_TRAFFIC_ALL"

  template {
    containers {
      image = var.api_gateway_image
      ports {
        container_port = 4000
      }
      env {
        name  = "AI_ENGINE_URL"
        value = google_cloud_run_v2_service.ai_engine.uri
      }
    }
  }
}

output "api_gateway_url" {
  value = google_cloud_run_v2_service.api_gateway.uri
}
