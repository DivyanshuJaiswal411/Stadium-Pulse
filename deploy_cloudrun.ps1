param (
    [string]$ProjectId = "stadiumpulse-493916"
)

Write-Host "Deploying AI Engine..."
gcloud run deploy ai-engine --source ./services/ai-engine --project $ProjectId --region us-central1 --allow-unauthenticated --port=8080

Write-Host "Deploying API Gateway..."
$AiEngineUrl = gcloud run services describe ai-engine --platform managed --region us-central1 --project $ProjectId --format "value(status.url)"
gcloud run deploy api-gateway --source ./services/api-gateway --project $ProjectId --region us-central1 --allow-unauthenticated --set-env-vars="AI_ENGINE_URL=$AiEngineUrl"

Write-Host "Deploying Notification Service..."
gcloud run deploy notification --source ./services/notification --project $ProjectId --region us-central1 --allow-unauthenticated

Write-Host "Deployment Complete!"
