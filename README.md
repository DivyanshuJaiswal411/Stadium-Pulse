<div align="center">
  <img src="https://img.shields.io/badge/StadiumPulse-%2300f2fe?style=for-the-badge" alt="StadiumPulse" />
  <h1>🏟️ StadiumPulse: Next-Gen Sporting Event Experience</h1>
  <p><b>Winner Tier MVP Architecture for Real-time Crowd Management, Dynamic Pricing & Navigation</b></p>
</div>

---

## 📖 The Problem 
Large-scale sporting venues face massive logistical challenges: dynamic crowd movement bottlenecks, unpredictable queue times, and a lack of real-time coordination which ultimately leads to a frustrating fan experience and lost revenue.

## 🚀 The Solution (StadiumPulse)
StadiumPulse is a highly scalable, serverless microservices architecture leveraging mock Artificial Intelligence to solve venue logistics. It acts both **reactively** to guide fans, and **proactively** to balance the crowd layout using behavioral economics.

Our **Winning Edge Features**:
- 🛣️ **Predictive Routing**: Dynamically route attendees away from congestion using RL routing agents (Mock).
- ⏳ **Queue Estimation**: Estimate queue lengths in real-time via LSTM sequence models based on localized density.
- 💸 **Dynamic Incentives Engine**: Automatically generates real-time "Flash Discounts" for under-utilized food/merch stalls to actively divert crowds away from chokepoints and drive venue revenue.

---

## 🌐 Live Production Deployments (Google Cloud Run)
The entire backend ecosystem is actively deployed to Google Cloud Run natively within project `stadiumpulse-493916`. The services are federated, highly available, and instantly scalable.

### 1. API Gateway (GraphQL Interface) - *Main Entrypoint*
Accepts unified queries for predictive routing & densities, aggregating the AI ecosystem.
🔗 **URL**: [https://api-gateway-565625473064.us-central1.run.app/graphql](https://api-gateway-565625473064.us-central1.run.app/graphql)

### 2. AI Intelligence Engine (FastAPI)
Simulates the intelligent routing algorithms (LSTM, RL, Temporal CNN) and the active behavioral economics model. 
🔗 **URL**: [https://ai-engine-565625473064.us-central1.run.app](https://ai-engine-565625473064.us-central1.run.app)
*(Try: `/dynamic_incentives` or `/health` endpoints)*

### 3. Notification Stream Processor (Socket.io)
Real-time Socket.io daemon fed by a live Redis event stream, broadcasting stadium density alerts instantaneously.
🔗 **URL**: [https://notification-565625473064.us-central1.run.app](https://notification-565625473064.us-central1.run.app)

---

## 🏗️ Technical Architecture
Our architecture consists of isolated, purpose-built microservices containerized via Docker and dynamically deployed natively to GCP Cloud Run.

- **API Gateway**: Fastify + GraphQL with Mercurius.
- **AI Core**: Python FastAPI.
- **Live Event Bus**: Redis Pub/Sub Streams + WebSockets (Socket.io).
- **Frontend / Dashboards**: Glassmorphism premium UIs built via generated design systems.
- **Infrastructure**: Native Cloud Run Deployer Scripting (`deploy_cloudrun.ps1`/`gcloud`).

---

## 💻 Running Locally

To test the ecosystem locally using Docker Compose:

```bash
# 1. Spin up the Core Microservices (Redis, FastAPI AI, Fastify Gateway, WebSockets)
docker-compose up --build -d

# 2. View Backend Endpoints
# AI Engine: http://localhost:8000
# API Gateway: http://localhost:4000/graphql
# Notifications: http://localhost:5000
```

## ☁️ Deploying to Production
Zero-downtime deployment script provided natively for Windows PowerShell leveraging the `gcloud` CLI:
```bash
# Deploys AI Engine, API Gateway (with auto-injected URLs) and Notification Service
.\deploy_cloudrun.ps1
```
