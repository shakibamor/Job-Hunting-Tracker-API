# Job Hunting Tracker – GraphQL API

This project is a Node.js + TypeScript GraphQL API.  
It can be built locally and run inside Docker.

---

## Prerequisites

Make sure you have the following installed:

- Node.js (v18+ recommended)
- npm
- Docker

---

## Build and Run Locally

### 1. Build the project

This will generate the compiled files in the `dist/` directory:

```bash
npm run build
```

### 2. Build the Docker image
```bash
docker build -t job-hunting-tracker .
```

### 3. Run the Docker container

```bash
docker run -p 4000:4000 job-hunting-tracker
```

### 4. Access the API
Open your browser or API client and navigate to http://localhost:4000/graphql, You should see the GraphQL playground or be able to send GraphQL requests.

## Architecture Overview

This project is a containerized Node.js API deployed on AWS using ECS Fargate
and fronted by an Application Load Balancer.

➡️ Detailed architecture: [docs/architecture.png](docs/architecture.png)
