# ⚔️ CodeBattle — Complete Technical & Architecture Guide

Welcome to the complete technical overview of **CodeBattle**, a real-time competitive coding platform built with React, Node.js, Socket.IO, MongoDB, and Docker.

---

## 📐 1. System Architecture Overview

```
                                ┌──────────────────────────┐
                                │   User Browser (Client)  │
                                └────────────┬─────────────┘
                                             │
                              HTTP REST API / WebSockets (Port 3000)
                                             │
┌───────────────────────────────────────────▼──────────────────────────────────────────┐
│                            Docker Compose System Container                           │
│                                                                                      │
│ ┌──────────────────────────┐   Reverse Proxy   ┌───────────────────────────────────┐ │
│ │    frontend Container    ├──────────────────►│         backend Container         │ │
│ │  Nginx serving React SPA │                   │ Express API / Socket.IO Server    │ │
│ └──────────────────────────┘                   └─────────────────┬─────────────────┘ │
└──────────────────────────────────────────────────────────────────┼───────────────────┘
                                                                   │
                                     ┌─────────────────────────────┴─────────────────────────────┐
                                     │                                                           │
                                     ▼                                                           ▼
                       ┌───────────────────────────┐                               ┌───────────────────────────┐
                       │      MongoDB Atlas        │                               │   External APIs           │
                       │  Users, Problems, Posts,  │                               │   Judge0 API, OneCompiler,│
                       │  Battle History, Elo      │                               │   Google OAuth 2.0        │
                       └───────────────────────────┘                               └───────────────────────────┘
```

---

## 🔑 2. Authentication & Identity Management

CodeBattle features direct, instant authentication paired with one-click Google OAuth 2.0.

### A. Direct Signup & Login Flow
* **Signup (`POST /api/auth/signup`)**:
  - Validates user input (email format, username uniqueness, password length ≥ 6).
  - Hashes the password using **bcrypt** (10 salt rounds).
  - Creates the user in MongoDB (`User` model) with `emailVerified: true` and issues a signed **7-day JWT**.
* **Login (`POST /api/auth/login`)**:
  - Validates credentials via `bcrypt.compare`.
  - Returns a signed JWT.

### B. Google OAuth 2.0 (`POST /api/auth/google`)
* Integrated using `@react-oauth/google` on the client and `google-auth-library` on the backend.
* **Account Linking Logic**:
  1. Searches DB for matching `googleId`. If found, issues JWT token immediately.
  2. If not found by `googleId`, searches by `email`. If existing account found, links `googleId` to the user and issues token.
  3. If user is completely new, auto-generates a unique handle (e.g. `johndoe1`), creates the user document with `googleId`, and issues token.

### C. JWT Security & Sessions
* Authenticated requests pass `Authorization: Bearer <token>`.
* Middleware (`authMiddleware.js`) decodes token containing `{ userId, username }` and attaches it to request context.

---

## ⚡ 3. Code Execution Pipeline & Traffic Control

Code execution is powered by `codeExecutionService.js` using a **3-Tier Execution Chain** for zero downtime, managed by an in-memory concurrency task queue and rate-limiting middleware to ensure server stability.

```
                              [Incoming Submission]
                                        │
                         ┌──────────────▼──────────────┐
                         │    Tier 1: Judge0 API       │
                         └──────────────┬──────────────┘
                                        │
                               (Fails / API Down)
                                        │
                         ┌──────────────▼──────────────┐
                         │   Tier 2: OneCompiler API   │
                         └──────────────┬──────────────┘
                                        │
                               (Fails / API Down)
                                        │
                         ┌──────────────▼──────────────┐
                         │  Tier 3: Local Bare-Metal   │
                         └─────────────────────────────┘
```

### A. Execution Tiers:
* **Tier 1 (Judge0 Cloud API)**: Free compiler engine cloud endpoint handling standard compilation and runtime evaluation.
* **Tier 2 (OneCompiler API)**: Secondary cloud compilation API fallback.
* **Tier 3 (Local Bare-metal Fallback)**: Runs the code on the host server using command-line runtimes (`node`, `python3`, `g++`, `javac`).

### B. In-Memory Task Queue (`queueService.js`):
* All submissions are processed through a Promise-based FIFO task queue.
* **Concurrency Control**: Restricts simultaneous executions to `QUEUE_CONCURRENCY` (default `2`), preventing CPU exhaustion.
* **Atomic Submissions**: Evaluates all problem testcases as a single atomic task before yielding to the next queued submission.

### C. Rate Limiting (`express-rate-limit`):
* **Global API Limit**: 150 requests per 15 minutes per IP.
* **Submission Rate Limit**: 5 submissions per minute per IP on `/api/submissions`.
* **Reverse Proxy Trust**: Enabled `app.set("trust proxy", 1)` for Render and Vercel compatibility.

---

## ⚔️ 4. Real-Time 1v1 Code Battles & Matchmaking

The core real-time battle system is powered by Socket.IO (`roomSocket.js`).

### A. Ranked & Random Matchmaking
* Players join the global matchmaking pool with their target difficulty (*Easy, Medium, Hard, Any*).
* The server automatically pairs compatible opponents, generates a dedicated battle room, fetches sample problem(s), and emits `battleStarted`.
* Players can cancel matchmaking at any time; disconnects are cleaned up automatically.

### B. Custom Battle Rooms
* Players can create private custom rooms with custom difficulty and question counts.
* Players mark themselves as ready; when both players are ready, the battle commences simultaneously.

### C. Anti-Cheat & Suspicion Score:
* Tracks copy-paste events, tab switches, typing velocity, and submission timing during duels.
* Calculates a `suspicionScore` per battle and updates `careerSuspicion` on user profile. If suspicion thresholds are breached (>60%), automatic bans are triggered.

---

## 🧩 5. Practice Mode & Daily Challenges

* **Practice Problemset (`/practice`)**:
  - Filter by difficulty (*Easy, Medium, Hard*), topics, and completion status.
  - Interactive Monaco Code Editor with syntax highlighting, custom theme, and auto-completion.
  - Features **Run Code** (tests against custom stdin input) and **Submit Code** (tests against official testcases).
* **Daily Challenge (`/daily-challenge`)**:
  - Rotates daily problem challenge.
  - Updates daily streak counters (`currentStreak`, `maxStreak`, `solveHistory` array storing dates in `YYYY-MM-DD` format).

---

## 💬 6. Community Forum & Social Feed

* **Posts & Discussions (`/forum`)**:
  - Create posts with code snippets, markdown formatting, tags, and titles.
  - Upvote/downvote posts.
  - Comment threads for code reviews and problem discussions.

---

## 📊 7. Leaderboards & User Profiles

* **Leaderboard (`/leaderboard`)**:
  - Displays global rankings ordered by ELO `rating`.
  - Shows user badges, win rate percentage, total solved count, and streak status.
* **User Profile (`/profile`)**:
  - Solved problem difficulty distribution charts (*Easy / Medium / Hard*).
  - Solve activity calendar heatmap.
  - Complete history of past 1v1 battle duels.

---

## 🛡️ 8. Admin Panel (`/admin`)

* Protected route requiring admin role (`isAdmin: true`).
* **Problem Management**: Upload new coding problems, define inputs/outputs, testcase sets, time limits, and point values.
* **User Moderation**: View flagged battle logs, manage user bans (`battleBanned`), and review suspicion scores.

---

## 📁 9. Key Directory Structure

```text
cb handdrawn theme/
├── backend/
│   ├── config/              # Database connection setup
│   ├── controllers/         # API controllers (auth, problem, submission, etc.)
│   ├── middleware/          # JWT authentication middleware
│   ├── models/              # Mongoose schemas (User, Problem, Post, etc.)
│   ├── routes/              # Express API route definitions
│   ├── services/            # Code execution engine & task queue
│   ├── socket/              # Real-time room battle & matchmaking socket handlers
│   ├── Dockerfile           # Backend Node.js container image
│   └── server.js            # Main Express & Socket.IO server entrypoint
│
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios instance & HTTP interceptors
│   │   ├── components/      # Reusable UI components (AuthForm, Navbar, etc.)
│   │   ├── pages/           # Application views (Battle, Practice, Dashboard, etc.)
│   │   ├── App.jsx          # React Router route configuration
│   │   └── main.jsx         # App root & Google OAuth Provider wrapper
│   ├── Dockerfile           # Frontend multi-stage Vite + Nginx build
│   └── nginx.conf           # SPA Nginx server config
│
├── docker-compose.yml       # Root multi-container orchestration configuration
├── DEPLOYMENT.md            # Step-by-step local & cloud deployment guide
└── PROJECT_GUIDE.md         # Full project technical documentation (this file)
```
