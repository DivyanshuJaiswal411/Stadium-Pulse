param (
    [string]$ProjectId = "stadiumpulse-hackathon-2026"
)

Write-Host "Deploying AI Engine..."
gcloud builds submit ./services/ai-engine --tag gcr.io/$ProjectId/ai-engine
gcloud run deploy ai-engine --image gcr.io/$ProjectId/ai-engine --region us-central1 --allow-unauthenticated

Write-Host "Deploying API Gateway..."
gcloud builds submit ./services/api-gateway --tag gcr.io/$ProjectId/api-gateway
gcloud run deploy api-gateway --image gcr.io/$ProjectId/api-gateway --region us-central1 --allow-unauthenticated

Write-Host "Deploying Notification Service..."
gcloud builds submit ./services/notification --tag gcr.io/$ProjectId/notification
gcloud run deploy notification --image gcr.io/$ProjectId/notification --region us-central1 --allow-unauthenticated

Write-Host "Deployment Complete!"
