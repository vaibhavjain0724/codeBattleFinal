# 🚀 CodeBattle Deployment & Architecture Guide

This guide explains how the CodeBattle application is structured, how Docker containerization works, and step-by-step instructions for local management and cloud redeployments.

---

## 🛠️ Project Architecture Overview

```
                      ┌─────────────────────────────────────────┐
                      │              Client Browser             │
                      └────────────────────┬────────────────────┘
                                           │
                                     Port 80 / 3000
                                           │
 ┌─────────────────────────────────────────▼────────────────────────────────────────┐
 │                              Docker Compose System                               │
 │                                                                                  │
 │  ┌──────────────────────────────┐            ┌────────────────────────────────┐  │
 │  │      frontend Container      │            │       backend Container        │  │
 │  │        (nginx:alpine)        │            │     (node:20-bookworm-slim)    │  │
 │  │  Serves Vite React Bundle    ├───────────►│  Express API & WebSockets      │  │
 │  └──────────────────────────────┘            └────────────────────────────────┘  │
 └──────────────────────────────────────────────────────────────────────────────────┘
```

### Key Technologies Built:
1. **Frontend**: Vite + React + Lucide Icons + `@react-oauth/google` served via **Nginx**.
2. **Backend**: Express + Socket.IO (for real-time duels) + Mongoose (MongoDB Atlas) + Nodemailer/Resend (OTP Service) + Google Auth Library.
3. **Code Execution**: 3-tier execution model (Judge0 API -> OneCompiler API -> Bare-metal local fallback).

---

## 🐳 Why Docker Port 3000 Failed Earlier

When you ran `docker compose up --build`, Docker successfully compiled all images! However, it threw this error at the end:
> `Error response from daemon: listen tcp 0.0.0.0:3000: bind: address already in use`

**Reason:** Your local non-docker backend command (`npm run dev`) was still running in another terminal window, occupying Port 3000. 

**Fix:** Port 3000 has now been freed and Docker Compose is officially up and running:
* **Frontend Web App**: [http://localhost:80](http://localhost:80) or [http://localhost](http://localhost)
* **Backend API**: [http://localhost:3000](http://localhost:3000)

---

## 🔄 How to Redeploy or Modify Current Deployment

Whether you are modifying code locally or deploying to a cloud server (AWS, DigitalOcean, VPS, Render), follow these simple workflows:

### Scenario A: Local Development (Fast Code Editing)
If you want instant hot-reloading without waiting for Docker builds every time you save code:

1. Stop Docker containers:
   ```bash
   docker compose down
   ```
2. Start local dev servers:
   ```bash
   # Terminal 1 (Backend)
   cd backend && npm run dev

   # Terminal 2 (Frontend)
   cd frontend && npm run dev
   ```

---

### Scenario B: Testing or Redeploying with Docker (Local / VPS)

Whenever you edit files and want to rebuild and update the production Docker deployment:

#### 1. Rebuild & Restart Containers:
```bash
docker compose up --build -d
```
*(The `-d` flag runs containers in detached background mode).*

#### 2. View Live Logs:
```bash
# View backend logs (shows OTP codes, DB connection, socket events)
docker compose logs -f backend

# View frontend Nginx logs
docker compose logs -f frontend
```

#### 3. Stop Containers:
```bash
docker compose down
```

---

## ☁️ Deploying to a Cloud VPS (DigitalOcean / AWS / Linode)

If you are pushing this to a remote server, here is the exact deployment procedure:

1. **SSH into your server** and install Docker + Docker Compose.
2. **Clone your repository**:
   ```bash
   git clone <your-repo-url>
   cd "cb handdrawn theme"
   ```
3. **Create the environment file** on the server:
   ```bash
   cp .env.example .env
   nano .env
   ```
   * Fill in `MONGO_URI`, `JWT_SECRET`, `RESEND_API_KEY`, `GOOGLE_CLIENT_ID`, etc.
   * Set `VITE_API_URL` to your domain or server IP (e.g. `http://your-server-ip:3000` or `https://api.yourdomain.com`).
   * Set `CORS_ORIGIN` to your domain (e.g. `https://yourdomain.com`).

4. **Launch the production deployment**:
   ```bash
   docker compose up --build -d
   ```

5. **Updating your cloud deployment in the future**:
   ```bash
   git pull origin main
   docker compose up --build -d
   ```
   Docker will automatically rebuild only changed layers and restart the containers with zero downtime.

---

## 🌐 Deploying to Render (Backend) & Vercel (Frontend)

If you are running the backend on Render and the frontend on Vercel:

### 1. Render (Backend API & WebSockets)
* **Root Directory**: `backend`
* **Build Command**: `npm install`
* **Start Command**: `npm start` (or `node server.js`)
* **Environment Variables**:
  * `PORT`: `3000` (or default port allocated by Render)
  * `MONGO_URI`: `mongodb+srv://<username>:<password>@cluster0.vyidpbt.mongodb.net/codebattle`
  * `JWT_SECRET`: `<your-jwt-secret>`
  * `CORS_ORIGIN`: `https://code-battle-final.vercel.app`
  * `RESEND_API_KEY`: `<your-resend-key>`
  * `ONECOMPILER_API_KEY`: `<your-onecompiler-key>` (optional)
  * `GOOGLE_CLIENT_ID`: `<your-google-client-id>`

### 2. Vercel (Frontend SPA)
* **Framework Preset**: `Vite`
* **Root Directory**: `frontend`
* **Build Command**: `npm run build`
* **Output Directory**: `dist`
* **Environment Variables**:
  * `VITE_API_URL`: `https://codebattlefinal.onrender.com`
  * `VITE_GOOGLE_CLIENT_ID`: `<your-google-client-id>`

