<div align="center">
  <img src="https://img.shields.io/badge/StadiumPulse-%2300f2fe?style=for-the-badge" alt="StadiumPulse" />
  <h1>🏟️ StadiumPulse: Next-Gen Sporting Event Experience</h1>
  <p><b>Winner Tier MVP Architecture for Real-time Crowd Management & Navigation</b></p>
</div>

## 📖 Problem Statement
Large-scale sporting venues face massive logistical challenges: dynamic crowd movement bottlenecks, unpredictable queueing, and a lack of real-time coordination. StadiumPulse solves this.

## 🚀 The Solution
StadiumPulse is a highly scalable, real-time microservices architecture leveraging Mock Artificial Intelligence to:
- **Predict** crowd movements using Temporal CNNs (Mock).
- **Estimate** queue lengths in real-time via LSTM sequence models (Mock).
- **Route** attendees dynamically away from congestion using RL routing agents.

## 🏗️ Technical Architecture
Our architecture consists of isolated, purpose-built microservices orchestrated via Docker and scaled via GCP Cloud Run.

- **Frontend Staff Dashboard**: Next.js (App Router) + Glassmorphism Premium UI.
- **Frontend Attendee App**: React Native (Expo) PWA.
- **API Gateway**: Fastify + GraphQL with Mercurius.
- **AI Core**: Python FastAPI + PyTorch/ONNX (Simulated logic).
- **Live Event Bus**: Redis Pub/Sub Streams + WebSockets (Socket.io).
- **Infrastructure**: Terraform + Kubernetes (GKE) / Cloud Run.

## 💻 Running Locally
```bash
# 1. Spin up the Core Services (Redis, FastAPI, Fastify, WebSockets)
docker-compose up -d

# 2. Start the App Dashboard
cd apps/staff-dashboard
npm install
npm run dev
# The Next.js dashboard will be at http://localhost:3000

# 3. Start the Attendee View
cd apps/attendee
npm install
npm start
```

## ☁️ Deploying to Production
Use the provided `deploy_cloudrun.ps1` or Terraform stack:
```bash
cd infra/terraform
terraform init
terraform apply
```
