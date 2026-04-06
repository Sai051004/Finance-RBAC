# 🏦 LedgerCore: Enterprise Finance Data Processing Backend

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-Caching-DC382D?style=for-the-badge&logo=redis)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge&logo=docker)](https://www.docker.com/)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI_3.0-85EA2D?style=for-the-badge&logo=swagger)](https://swagger.io/)

**LedgerCore** is a production-grade, highly scalable RESTful backend service built for secure financial data processing. Engineered from the ground up for a Staff/Principal Backend Engineering level, it abandons basic MVC architectures in favor of a rigid **Service-Oriented Domain Architecture**.

This project explicitly demonstrates mastery over enterprise-backend ecosystems, showcasing advanced **Role-Based Access Control (RBAC)**, multi-layered Redis caching pipelines, background asynchronous audit trails, and strict defensive security middlewares.

---

## 🔥 Recruiter & Hiring Manager Highlights (Core Engineering Decisions)

This backend was not built as a simple CRUD app. It was designed simulating real-world high-traffic constraints utilizing defensive and optimized backend engineering practices natively.

### 1. Robust Service-Oriented Architecture
- **Separation of Concerns**: Controllers are kept strictly **"Thin"**—they only parse HTTP payloads. All underlying business logic flows dynamically inside isolated `src/services/` (e.g., `dashboardService.js`, `authService.js`).
- **Scalability**: By natively decoupling logic from HTTP bounds, the services natively support background chron-jobs or gRPC integrations securely.

### 2. Advanced Security & Access Token Rotation
- **Access & Refresh Tokens**: Abandons singular long-lived tokens securely. Issues short-lived (15m) `AccessTokens` directly, and binds a 30-day cryptographically signed `RefreshToken` explicitly inside an **`HttpOnly` and `Strict SameSite` Cookie** effectively neutralizing automated XSS payload thefts natively.
- **RBAC**: Implemented multi-layered route authorization (`VIEWER`, `ANALYST`, `ADMIN`) intercepting native route execution flows prior to reaching Controllers.
- **Defensive Edge Hardening**: Leverages `helmet` (HTTP header protection), `express-rate-limit` (memory-based brute-force prevention), and robust Mongoose-layer validations preventing NoSQL injection.

### 3. High-Performance Database Optimizations
- **Redis Aggregation Caching**: Dashboard endpoints computing heavy categorical/chronological Mongoose Pipelines (`getCategoryTotals`, `getTrends`) are aggressively locked into a Redis memory cache layer. They automatically invalidate specifically referencing the user's `$id` whenever mutating operations (Create/Update/Delete) execute natively.
- **Strict Soft-Deletions**: Data is never hard-deleted. Financial records utilize `isDeleted: Boolean` flags, paired with native query-hooks catching all `(/^find/)` iterations.
- **Compound Database Indexing**: Queries utilize specific multi-field structure mappings `({ user: 1, date: -1, type: 1 })` drastically neutralizing time-complexities natively prior to pipeline aggregations sorting.

### 4. Background Asynchronous Audit Logging
- **"Fire and Forget" Mechanics**: Features a secondary `AuditLog` Mongoose table monitoring all mutative operations (`CREATE`, `UPDATE`, `DELETE`). The insertion algorithm is intentionally detached from the main executing Promise wrapper using pure asynchronous execution hooks so database-write delays **never block or slow down** the primary API response.

### 5. API Documentation & Advanced Utilities
- **Self-Generating OpenAPI (Swagger)**: A native Swagger UI rendering directly bounds to `/api-docs` seamlessly mapping JWT Bearer components traversing schemas directly from `app.js`.
- **ApiFeatures Utility**: Advanced URL query string parser handling dynamic endpoints seamlessly matching `$gte`, `$lte`, categorical sorting, and algorithmic aggregations directly derived from the standard HTTP standard parameter specifications.
- **Centralized Error Parsing**: Implemented functional `AppError`, securely capturing edge cases explicitly avoiding random JSON leakages preventing bad stack trace output in Production boundaries natively.

---

## 📂 Project Architecture Pattern

```text
finance/
├── backend/
│   ├── src/
│   │   ├── config/            # Resilient Infrastructure bindings (Redis, MongoDB, Swagger)
│   │   ├── services/          # Pure Business Logic (RBAC tokens, Tracking, Aggregations)
│   │   ├── controllers/       # Thin Route Parsing resolving Req/Res payloading exclusively
│   │   ├── models/            # Advanced Mongoose schemas (Compound Indexes & Query Middlewares)
│   │   ├── middlewares/       # Core Defensive mechanics (AppErrors, asyncHandler, Rate_Limit)
│   │   ├── routes/v1/         # Explicit Version 1 API tree nodes
│   │   ├── utils/             # Native functional helpers (Query manipulation APIs)
│   │   ├── app.js             # Core Express Configuration payload resolving interceptors
│   │   └── server.js          # Hardware Bootstrapping & Global Process Fault Intercepts
│   ├── tests/
│   │   └── integration/       # Jest configuration structures & boundary matrices
│   ├── Dockerfile             # Multi-stage optimized image builder securely omitting layers
│   └── docker-compose.yml     # Distributed micro-services layout format (Mongo + Redis + Node)
```

---

## 💻 Technical Stack

- **Runtime Engine**: Node.js v18+ | Express.js 5.x natively handled utilizing modernized pathing mechanisms
- **Persistence Layer**: MongoDB + Mongoose (Structured soft-deletion and Compound indexing)
- **Memory & Caching**: Redis Cluster Integration mapping key-value expiration timeouts
- **Authentication**: JWT (JSON Web Tokens) Dual-Issuance via `bcryptjs` algorithms
- **Documentation**: Swagger UI Express mapping components natively
- **Quality Assurance**: Jest + Supertest testing assertions

---

## ⚙️ Installation & CI/CD Deployment

### 1. Prerequisites
- Docker & Docker Compose
- Node.js v18+ 

### 2. Base Configuration Setup
Clone the repository and install dependency bounds safely:
```bash
git clone https://github.com/your-username/ledgercore-api.git
cd ledgercore-api/backend
npm install
```

Configure your `.env` securely matching your isolated network resources:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/finance_dashboard
JWT_SECRET=super_secret_cryptographic_algorithm_signature
JWT_EXPIRES_IN=15m
REDIS_URL=redis://localhost:6379
```

### 3. Launch via Docker Engine (Recommended)
Micro-orchestration automatically spins up isolated Mongo, Redis, and backend partitions seamlessly bound via Virtual bridge loops securely natively:
```bash
docker-compose up --build
```
*The API interface automatically aligns on **`http://localhost:5000/api/v1`***

### 4. Naked Local Development Sequence
Ensure Redis and Mongo operate explicitly inside the host OS prior to executing:
```bash
npm run dev
# OR Native initialization
npm start
```

---

## 📖 API Documentation Access (Swagger)
Once the server boot sequence binds correctly onto port 5000, immediately traverse to the live OpenAPI documentation to engage directly with the platform interfaces dynamically tracking real schemas natively:
**Platform Address:** **`http://localhost:5000/api-docs`**

*Endpoints successfully render component requirements dynamically explicitly requesting HTTP-Only token exchanges inside the headers universally!*

---

## ✔️ Operational Integration Tests
Confirm internal validation limits locally using the pre-configured Jest CI/CD testing script targeting boundary parameters securely directly blocking memory leaks natively:
```bash
npm test
```
