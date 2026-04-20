<div align="center">
  <img src="https://img.shields.io/badge/StadiumPulse-%2300f2fe?style=for-the-badge" alt="StadiumPulse" />
  <h1>🏟️ StadiumPulse</h1>
  <p><b>AI-Powered Real-Time Crowd Management & Navigation for Large-Scale Sporting Venues</b></p>

  <a href="https://staff-dashboard-565625473064.us-central1.run.app"><img src="https://img.shields.io/badge/Live%20Demo-%2300f2fe?style=for-the-badge&logo=google-cloud&logoColor=black" alt="Live Demo" /></a>
  <a href="https://github.com/DivyanshuJaiswal411/Stadium-Pulse"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" /></a>
  <a href="https://api-gateway-565625473064.us-central1.run.app/graphiql"><img src="https://img.shields.io/badge/GraphQL-API Playground-E10098?style=for-the-badge&logo=graphql&logoColor=white" /></a>
</div>

---

## 📖 Problem Statement

Large-scale sporting venues host tens of thousands of fans simultaneously, creating:
- **Dangerous crowd bottlenecks** at gates and concourses
- **Unpredictable, long queue times** at food courts and bathrooms
- **No real-time visibility** for staff to intervene proactively
- **Lost venue revenue** from imbalanced foot traffic

Existing solutions are reactive at best — security staff notice congestion after it happens. StadiumPulse makes crowd management **proactive and intelligent**.

---

## 💡 Approach & Logic

### Core Philosophy: Predict → Guide → Incentivize

StadiumPulse operates in three layered tiers of intelligence:

**Tier 1 — Predict (AI Engine)**
Every 5 seconds, our AI Engine simulates sensor readings across all stadium zones and runs them through three models:
- A **Temporal CNN** to estimate crowd density per zone
- An **LSTM sequence model** to predict queue wait times based on occupancy trends
- An **RL-based routing agent** to compute optimal movement paths avoiding high-density zones

**Tier 2 — Guide (API Gateway + Dashboard)**
All predictions are federated through a **GraphQL API Gateway** which the Staff Dashboard polls in real-time. Staff get an instant visual heatmap showing which zones are `NORMAL`, `WARNING`, or `CRITICAL` — enabling rapid intervention decisions.

**Tier 3 — Incentivize (Dynamic Incentives Engine — Key Innovation)**
Rather than just monitoring, StadiumPulse *actively reshapes crowd behaviour*. When a zone like "Food Court North" drops below 40% density, the AI automatically generates a **flash discount** (e.g., "20% off for 15 minutes") to economically incentivize fans to redistribute — reducing bottlenecks without coercive measures. This is grounded in **behavioural economics** (nudge theory).

### Data Flow

```
Zone Sensors (Simulated)
        │
        ▼
  AI Engine (FastAPI)          ← Runs density, queue, routing & incentive models
        │
        ▼
  API Gateway (GraphQL)        ← Federates and exposes all AI outputs via a unified API
        │
   ┌────┴────────────────┐
   ▼                     ▼
Staff Dashboard       Notification Service
(Next.js Live UI)     (Socket.io + Redis Streams)
                       ← Broadcasts real-time alerts to all connected clients
```

---

## ⚙️ How the Solution Works

### 1. AI Engine (`/services/ai-engine`)
A **Python FastAPI** service exposing four intelligence endpoints:

| Endpoint | Model | Output |
|---|---|---|
| `GET /crowd_density` | Temporal CNN (Mock) | Density % and status per zone |
| `POST /predict_queue` | LSTM (Mock) | Estimated wait time in minutes |
| `POST /optimal_route` | RL Agent (Mock) | Step-by-step path avoiding congestion |
| `GET /dynamic_incentives` | Behavioural Economics Engine | Flash discounts for under-utilized stands |

When density exceeds `0.85` (critical threshold), the engine also publishes an alert to a **Redis Stream** (`crowd_alerts`) for real-time processing.

### 2. API Gateway (`/services/api-gateway`)
A **Fastify + Mercurius GraphQL** server that acts as the single entrypoint for all clients. It abstracts individual microservice calls into a clean, typed GraphQL schema — improving maintainability and preventing clients from being tightly coupled to internal service URLs.

### 3. Notification Service (`/services/notification`)
A **Socket.io** server that subscribes to the Redis `crowd_alerts` stream using `XREAD BLOCK`. Whenever the AI Engine publishes a critical alert, the notification service broadcasts it over WebSockets to all connected staff clients in real-time — achieving sub-second alert propagation without polling.

### 4. Staff Dashboard (`/apps/staff-dashboard`)
A **Next.js 14** (App Router) frontend that:
- Polls the GraphQL API every 5 seconds for live crowd density data
- Renders an interactive **zone-by-zone density heatmap** with colour-coded status
- Displays **AI queue predictions** ranked by wait time
- Shows the **Dynamic Incentives** tab with active flash discounts to show staff what campaigns are running

---

## 📐 Assumptions Made

1. **Sensor Data is Simulated**: In a production system, sensor inputs would come from computer vision cameras, RFID gates, or mobile GPS clustering. For this MVP, zone density is simulated with a seeded random function with realistic variance to mimic real-world patterns.
2. **ML Models are Mocked**: The LSTM and RL models are implemented as mathematical approximations (linear scaling, weighted randomness) rather than trained neural networks — the architecture is structured so these can be swapped for real ONNX/TensorFlow models without changing any other service.
3. **Redis is Ephemeral**: For the hackathon, Redis is run as a dependency in docker-compose locally. In production, this would be replaced with **Google Cloud Memorystore for Redis**.
4. **Authentication is Disabled**: JWT verification is disabled for hackathon accessibility. Production deployments would use **Google Cloud IAP (Identity-Aware Proxy)** or Firebase Auth.
5. **Single-region Deployment**: All services are deployed to `us-central1`. A production system would use multi-region Cloud Run with a Global Load Balancer.

---

## 📊 Evaluation Criteria — How We Address Each

### ✅ Code Quality — Structure, Readability, Maintainability
- **Microservices architecture**: Each service is a single-responsibility unit with its own `Dockerfile`, `package.json`/`requirements.txt` and dedicated source directory
- **GraphQL schema** acts as a typed contract between frontend and backend — easy to extend
- **Environment variables** are used everywhere (no hardcoded URLs or secrets)
- **Code is documented** with docstrings on all AI endpoint functions

### ✅ Security — Safe and Responsible Implementation
- All services deployed with Cloud Run's **built-in HTTPS/TLS** — no plaintext traffic
- **CORS is explicitly configured** (`@fastify/cors`) on the API Gateway — not open-ended
- **No secrets are committed to source control** — all config is injected via Cloud Run environment variables at deploy time
- The deployment script uses **`--allow-unauthenticated`** only for hackathon demo purposes — the codebase is structured to flip to **IAM-based auth** or Google Cloud IAP in one flag change
- Redis stream access is network-scoped within the service mesh

### ✅ Efficiency — Optimal Use of Resources
- **Cloud Run scales to zero** when no traffic is present — zero idle cost
- The **GraphQL API Gateway** batches multiple backend calls into a single client request — reducing round trips
- Next.js uses **`output: standalone`** Docker builds — the production container is minimal (no devDependencies shipped)
- The notification service uses **Redis `XREAD BLOCK`** — event-driven, not polling — eliminating unnecessary CPU cycles
- All AI model results are lightweight JSON — no heavy binary payloads

### ✅ Testing — Validation of Functionality
**Live API verification** — you can test every endpoint directly:

```graphql
# GraphQL Playground: https://api-gateway-565625473064.us-central1.run.app/graphiql

query TestAll {
  health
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
  predictQueue(zone_id: "gate_A", current_occupancy: 80) {
    predicted_wait_time_minutes
    confidence_score
  }
  getOptimalRoute(start_zone: "gate_A", end_zone: "gate_B") {
    route
    estimated_time_mins
    reason
  }
}
```

**Health endpoints** are available on all services:
- `GET https://ai-engine-565625473064.us-central1.run.app/health`
- `GET https://api-gateway-565625473064.us-central1.run.app/graphql` → `query { health }`
- `GET https://notification-565625473064.us-central1.run.app/health`

### ✅ Accessibility — Inclusive and Usable Design
- **WCAG colour contrast**: All status colours (`#ff4d4f` red, `#faad14` amber, `#52c41a` green) meet minimum AA contrast ratios against the dark background
- **Semantic HTML** used throughout the Next.js dashboard — `<main>`, `<header>`, `<h1>`, `<h2>` hierarchy maintained
- **No information is conveyed by colour alone** — status text (`CRITICAL`, `WARNING`, `NORMAL`) is displayed alongside colour indicators
- **Responsive layout** — the dashboard grid reflows to single-column on mobile viewports (media queries in `page.module.css`)
- **Focus-visible styles** preserved — keyboard navigable tab UI

### ✅ Google Services — Meaningful Integration
| Google Service | How It's Used |
|---|---|
| **Google Cloud Run** | Hosts all 4 containerized services — auto-scales, zero idle cost, built-in HTTPS |
| **Google Cloud Build** | Source-based deployment (`--source` flag) triggers Cloud Build automatically to build Docker images |
| **Google Artifact Registry** | Built Docker images are stored and versioned in Artifact Registry under `stadiumpulse-493916` |
| **Google Cloud Logging** | All service stdout/stderr is automatically captured in Cloud Logging — queryable via `gcloud logging read` |
| **Google Cloud IAM** | Service-to-service permissions managed via IAM roles; `--allow-unauthenticated` flag controls public access |

---

## 🌐 Live Deployment Links

| Service | URL |
|---|---|
| 🖥️ **Staff Dashboard (Live Preview)** | **[https://staff-dashboard-565625473064.us-central1.run.app](https://staff-dashboard-565625473064.us-central1.run.app)** |
| 🔬 GraphQL API Playground | [https://api-gateway-565625473064.us-central1.run.app/graphiql](https://api-gateway-565625473064.us-central1.run.app/graphiql) |
| 🧠 AI Engine | [https://ai-engine-565625473064.us-central1.run.app](https://ai-engine-565625473064.us-central1.run.app) |
| 📡 Notification Service | [https://notification-565625473064.us-central1.run.app](https://notification-565625473064.us-central1.run.app) |
| 📦 GitHub Repository | [https://github.com/DivyanshuJaiswal411/Stadium-Pulse](https://github.com/DivyanshuJaiswal411/Stadium-Pulse) |

> **GCP Project:** `stadiumpulse-493916` · **Region:** `us-central1`

---

## 💻 Running Locally

```bash
git clone https://github.com/DivyanshuJaiswal411/Stadium-Pulse.git
cd Stadium-Pulse

# Start all backend services via Docker Compose
docker-compose up --build -d

# Start the frontend dashboard
cd apps/staff-dashboard
npm install && npm run dev
# → http://localhost:3000
```

## ☁️ One-Click Cloud Deployment

```powershell
# Windows PowerShell — deploys all 4 services to Cloud Run
.\deploy_cloudrun.ps1
```

---

## 📁 Repository Structure

```
StadiumPulse/
├── apps/
│   ├── staff-dashboard/        # Next.js 14 Frontend (deployed)
│   │   ├── app/page.js         # Main dashboard — live API connected
│   │   ├── Dockerfile          # Multi-stage standalone build
│   │   └── next.config.js      # Bakes in production API URL
│   └── attendee/               # React Native Attendee App (local)
├── services/
│   ├── ai-engine/              # Python FastAPI — AI core (deployed)
│   │   ├── main.py             # All 4 AI endpoints
│   │   └── Dockerfile
│   ├── api-gateway/            # Node.js GraphQL Gateway (deployed)
│   │   ├── src/index.js        # Schema + resolvers
│   │   └── Dockerfile
│   └── notification/           # Socket.io Stream Processor (deployed)
│       ├── src/index.js        # Redis XREAD + Socket.io broadcast
│       └── Dockerfile
├── docker-compose.yml          # Local full-stack setup
└── deploy_cloudrun.ps1         # Automated Cloud Run deployment script
```

---

<div align="center">
  <p>Built with ❤️ for the Hackathon · Powered by Google Cloud Run</p>
</div>
