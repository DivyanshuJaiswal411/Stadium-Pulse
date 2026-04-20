<div align="center">
  <img src="https://img.shields.io/badge/StadiumPulse-%2300f2fe?style=for-the-badge" alt="StadiumPulse" />
  <h1>🏟️ StadiumPulse</h1>
  <p><b>AI-Powered Real-Time Crowd Management & Navigation for Large-Scale Sporting Venues</b></p>

  <a href="https://staff-dashboard-565625473064.us-central1.run.app"><img src="https://img.shields.io/badge/Live%20Demo-%2300f2fe?style=for-the-badge&logo=google-cloud&logoColor=black" alt="Live Demo" /></a>
  <a href="https://github.com/DivyanshuJaiswal411/Stadium-Pulse"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub" /></a>
  <a href="https://api-gateway-565625473064.us-central1.run.app/graphiql"><img src="https://img.shields.io/badge/GraphQL-API Gateway-E10098?style=for-the-badge&logo=graphql&logoColor=white" alt="API" /></a>
</div>

---

## 🎯 Problem Statement
Large-scale sporting venues face massive logistical challenges: dynamic crowd bottlenecks, unpredictable queue times, and zero real-time coordination — leading to a frustrating fan experience and lost venue revenue.

## 🚀 Our Solution
StadiumPulse is a fully serverless, real-time microservices platform that uses mock AI to both **reactively guide** fans and **proactively balance crowds** using behavioral economics.

### ✨ Key Features
- 🧠 **AI Queue Prediction** — LSTM-based sequence models estimate wait times per zone in real-time
- 🗺️ **Smart Routing** — RL agents dynamically route attendees away from congested areas
- 📡 **Live Density Heatmap** — Temporal CNN crowd predictor showing real-time zone congestion
- 💸 **Dynamic Incentives Engine** *(Winning Feature)* — Automatically generates flash discounts for under-utilized stands to actively redirect crowds away from chokepoints and drive venue revenue

---

## 🌐 Live Deployment Links (Google Cloud Run)

| Service | URL | Description |
|---|---|---|
| 🖥️ **Staff Dashboard (Frontend)** | **[https://staff-dashboard-565625473064.us-central1.run.app](https://staff-dashboard-565625473064.us-central1.run.app)** | Live UI — crowd heatmap, queue predictions, incentives |
| 🌐 **API Gateway (GraphQL)** | [https://api-gateway-565625473064.us-central1.run.app/graphql](https://api-gateway-565625473064.us-central1.run.app/graphql) | Unified GraphQL API — main backend entrypoint |
| 🔬 **GraphQL Playground** | [https://api-gateway-565625473064.us-central1.run.app/graphiql](https://api-gateway-565625473064.us-central1.run.app/graphiql) | Interactive API explorer for judges |
| 🧠 **AI Engine** | [https://ai-engine-565625473064.us-central1.run.app](https://ai-engine-565625473064.us-central1.run.app) | FastAPI — crowd density, queue prediction, routing, incentives |
| 📡 **Notification Service** | [https://notification-565625473064.us-central1.run.app](https://notification-565625473064.us-central1.run.app) | Socket.io real-time alert broadcaster |

> **GCP Project ID:** `stadiumpulse-493916` · **Region:** `us-central1`

---

## 🏗️ Technical Architecture

```
┌─────────────────────────────────────────────┐
│           Staff Dashboard (Next.js)          │
│  staff-dashboard-565625473064.us-central1    │
└─────────────────┬───────────────────────────┘
                  │ GraphQL Queries
┌─────────────────▼───────────────────────────┐
│        API Gateway (Fastify + Mercurius)     │
│  api-gateway-565625473064.us-central1        │
└──────┬──────────────────────────────────────┘
       │ HTTP REST Calls
┌──────▼──────────┐    ┌────────────────────────┐
│   AI Engine     │    │  Notification Service  │
│  (FastAPI)      │───▶│  (Socket.io + Redis)   │
│  ai-engine-...  │    │  notification-...      │
└─────────────────┘    └────────────────────────┘
```

### Stack
| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18, Glassmorphism CSS |
| API Gateway | Node.js, Fastify, Mercurius (GraphQL) |
| AI Engine | Python 3.11, FastAPI, Uvicorn |
| Real-time | Socket.io, Redis Streams |
| Infrastructure | Google Cloud Run, Docker, Cloud Build |

---

## 🔍 Try the API Live

Open the [GraphQL Playground](https://api-gateway-565625473064.us-central1.run.app/graphiql) and run:

```graphql
query {
  crowdDensity {
    zone_id
    density_level
    status
  }
  getDynamicIncentives {
    stand_id
    flash_discount_percent
    message
  }
}
```

---

## 💻 Running Locally

```bash
# Clone the repo
git clone https://github.com/DivyanshuJaiswal411/Stadium-Pulse.git
cd Stadium-Pulse

# Start all backend services (requires Docker)
docker-compose up --build -d

# Start the frontend dashboard
cd apps/staff-dashboard
npm install
npm run dev
# → Opens at http://localhost:3000
```

## ☁️ Deploy to Cloud Run

```powershell
# Deploys AI Engine, API Gateway, Notification Service & Staff Dashboard
.\deploy_cloudrun.ps1
```

---

## 📁 Repository Structure

```
StadiumPulse/
├── apps/
│   ├── staff-dashboard/     # Next.js Frontend (Cloud Run deployed)
│   └── attendee/            # React Native Attendee App
├── services/
│   ├── ai-engine/           # FastAPI AI Core (Cloud Run deployed)
│   ├── api-gateway/         # GraphQL Gateway (Cloud Run deployed)
│   └── notification/        # Socket.io Stream (Cloud Run deployed)
├── docker-compose.yml       # Local development setup
└── deploy_cloudrun.ps1      # One-click Cloud Run deployment
```

---

<div align="center">
  <p>Built with ❤️ for the Hackathon | Deployed on Google Cloud Run</p>
</div>
