<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).



# ⚡ Energy Ingestion Engine

A high‑scale **NestJS + PostgreSQL** backend system for ingesting, storing, and analyzing energy telemetry from **meters** and **electric vehicles**.

This project is built based on the provided **High‑Scale Energy Ingestion Engine** assignment document.

---

## 🚀 Features

* High‑throughput telemetry ingestion APIs
* Separate **live** and **historical** data models
* Vehicle efficiency & performance analytics (last 24h)
* Health check endpoint with DB connectivity validation
* PostgreSQL connection pooling
* Docker & Docker Compose support
* Swagger (OpenAPI) documentation
* ESLint + Prettier enforced

---

## 🧱 Tech Stack

* **Node.js** (v18+)
* **NestJS**
* **PostgreSQL**
* **pg** (node‑postgres)
* **Docker & Docker Compose**
* **Swagger / OpenAPI**
* **TypeScript**

---

## 📁 Project Structure

```
src/
├── analytics/
│   ├── analytics.controller.ts
│   ├── analytics.service.ts
│   └── analytics.module.ts
│
├── ingestion/
│   ├── ingestion.controller.ts
│   ├── ingestion.service.ts
│   ├── ingestion.module.ts
│   └── dto/
│       ├── meter.dto.ts
│       └── vehicle.dto.ts
│
├── health/
│   ├── health.controller.ts
│   ├── health.service.ts
│   └── health.module.ts
│
├── database/
│   └── database.module.ts
│
├── config/
│   └── database.config.ts
│
├── app.module.ts
├── main.ts
└── app.controller.ts
```

---

## 🗄️ Database Schema

### Meter Tables

```sql
CREATE TABLE meter_live (
  meter_id TEXT PRIMARY KEY,
  kwh_consumed_ac NUMERIC NOT NULL,
  voltage NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);

CREATE TABLE meter_history (
  id BIGSERIAL PRIMARY KEY,
  meter_id TEXT NOT NULL,
  kwh_consumed_ac NUMERIC NOT NULL,
  voltage NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);
```

### Vehicle Tables

```sql
CREATE TABLE vehicle_live (
  vehicle_id TEXT PRIMARY KEY,
  soc NUMERIC NOT NULL,
  kwh_delivered_dc NUMERIC NOT NULL,
  battery_temp NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);

CREATE TABLE vehicle_history (
  id BIGSERIAL PRIMARY KEY,
  vehicle_id TEXT NOT NULL,
  soc NUMERIC NOT NULL,
  kwh_delivered_dc NUMERIC NOT NULL,
  battery_temp NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=energy_db
```

---

## 🐳 Running with Docker (Recommended)

### Prerequisites

* Docker Desktop (AMD64)
* Docker Compose

### Start the application

```bash
docker compose up --build
```

Services started:

* API → [http://localhost:3000](http://localhost:3000)
* PostgreSQL → localhost:5432

---

## ▶️ Running Locally (Without Docker)

### 1. Install dependencies

```bash
npm install
```

### 2. Ensure PostgreSQL is running

* Create database:

```sql
CREATE DATABASE energy_db;
```

* Apply schema (tables)

### 3. Start application

```bash
npm run start:dev
```

---

## 📘 API Documentation (Swagger)

Once running, open:

```
http://localhost:3000/docs
```

---

## 🔌 API Endpoints

### Health

```
GET /health
```

Returns service + database health.

---

### Ingestion APIs

#### Ingest Meter Telemetry

```
POST /v1/ingest/meter
```

```json
{
  "meterId": "meter-1",
  "kwhConsumedAc": 12.5,
  "voltage": 230,
  "timestamp": "2026-02-09T10:00:00Z"
}
```

#### Ingest Vehicle Telemetry

```
POST /v1/ingest/vehicle
```

```json
{
  "vehicleId": "vehicle-1",
  "soc": 80,
  "kwhDeliveredDc": 10.2,
  "batteryTemp": 35,
  "timestamp": "2026-02-09T10:00:00Z"
}
```

---

### Analytics APIs

#### Vehicle Performance (Last 24h)

```
GET /v1/analytics/performance/:vehicleId
```

Returns total DC, total AC, average battery temperature, and efficiency.

---

#### Meter Analytics

```
GET /v1/analytics/meter/:meterId
```

Returns latest meter state.

---

## 🧪 Linting

```bash
npm run lint
npm run lint -- --fix
```

---

## 🧠 Design Notes

* **Connection pooling** via `pg.Pool`
* **Transactions** for atomic ingestion (live + history)
* **Time‑window analytics** using SQL aggregation
* **Separation of concerns** via NestJS modules
* **Docker‑first** deployment strategy

---

## 📌 Future Improvements

* Time‑series DB (TimescaleDB)
* Async ingestion via Kafka
* Partitioned history tables
* Authentication & rate limiting
* Prometheus metrics

---

## 👨‍💻 Author

Built as part of a **high‑scale backend system design & implementation assignment** using NestJS and PostgreSQL.

---

✅ Ready for local development, Docker deployment, and technical evaluation.
