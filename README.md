# Registration Frontend

This repository contains the **frontend** of the Registration System.
It is a **React + Vite** application served using **Nginx inside Docker**.

The frontend communicates with a separate backend service via REST APIs.

---

## 🧠 Architecture Overview

Browser
↓
Nginx (Docker)
↓
React (Vite build)
↓ /api/*
Backend API (separate repo)


- Frontend runs on **port 80**
- Backend runs separately on **port 5000**

---

## 📦 Repository

Frontend Repository:
https://github.com/endeavoursid/registration-frontend

Backend Repository (required to run APIs):
https://github.com/endeavoursid/registration-backend

---

## ✅ Prerequisites

Make sure the following are installed:

### 1. Git

git --version
2. Docker & Docker Compose
bash
Copy code
docker --version
docker compose version
Windows users must install Docker Desktop and enable WSL 2.

**📥 Step 1 — Clone the repository**

git clone https://github.com/endeavoursid/registration-frontend.git
cd registration-frontend
⚙️ Step 2 — Configure environment variables
Create a production environment file:


cp frontend/.env.example frontend/.env.production
Edit frontend/.env.production:


VITE_API_BASE_URL=http://localhost:5000/api
This URL must point to the running backend API.

**▶️ Step 3 — Run frontend using Docker**

docker compose -f root/docker-compose.frontend.yml up --build -d
🌐 Step 4 — Open the application
Open your browser and visit:

arduino
Copy code
http://localhost
The frontend should load and start calling backend APIs.

🛑 Stop the frontend

docker compose -f root/docker-compose.frontend.yml down
🚨 Common Issues
Frontend loads but APIs fail
Ensure backend is running

Check VITE_API_BASE_URL

Verify backend health:

curl http://localhost:5000/health
📁 Project Structure (Simplified)

frontend/
├── Dockerfile
├── nginx.conf
├── src/
├── .env.production   (local only)
└── .env.example
🔐 Security Notes
.env.production is not committed

All secrets are injected via environment variables

Docker is used for consistent builds

🏁 Summary
✔ Dockerized frontend
✔ Nginx-served React app
✔ Clean separation from backend
✔ Ready for local or VM deployment
