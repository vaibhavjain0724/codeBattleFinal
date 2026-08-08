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
                         ┌─────────────────────────────────────────┼─────────────────────────────────────────┐
                         │                                         │                                         │
                         ▼                                         ▼                                         ▼
           ┌───────────────────────────┐             ┌───────────────────────────┐             ┌───────────────────────────┐
           │      MongoDB Atlas        │             │   Docker Engine Socket    │             │   External Mail Service   │
           │  Users, Problems, OTPs,   │             │   Spawns Sandboxed        │             │   Resend API / Gmail      │
           │  Posts, Submissions       │             │   Execution Containers    │             │   SMTP Fallback           │
           └───────────────────────────┘             └───────────────────────────┘             └───────────────────────────┘
```

---

## 🔑 2. Authentication & Identity Management

CodeBattle features a dual-authentication system supporting both traditional email verification via OTP and one-click Google OAuth 2.0.

### A. Email Signup & 2-Step OTP Verification
* **Step 1 (`POST /api/auth/send-otp`)**:
  - Validates user input (email format, username uniqueness, password length ≥ 6).
  - Generates a 6-digit numeric OTP using `crypto.randomBytes()`.
  - Hashes the code using **SHA-256** before saving to MongoDB (`OTP` model).
  - Sets an auto-expiry time of **10 minutes** (managed via MongoDB TTL index).
  - Enforces a **60-second cooldown** between resend requests per email.
  - Sends email via the **3-Tier Delivery Chain**:
    1. *Resend API* (Primary production delivery with sketch-themed HTML email)
    2. *Gmail SMTP* (Automatic fallback via Nodemailer)
    3. *Terminal Console Log* (Development guard; OTP always prints in server terminal)

* **Step 2 (`POST /api/auth/verify-otp`)**:
  - Compares the SHA-256 hash of the submitted 6-digit code against the stored hash in MongoDB.
  - Limits guesses to **5 attempts maximum** before deleting the OTP session to prevent brute-force attacks.
  - Upon successful verification, creates the user account in MongoDB (`User` model) with `emailVerified: true`, deletes the OTP document, and returns a signed **7-day JWT**.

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

## ⚡ 3. Localized Sandboxed Code Execution Engine

Code execution is powered by `codeExecutionService.js` using a **3-Tier Execution Chain** for zero downtime and security.

```
                              [Incoming Submission]
                                        │
                         ┌──────────────▼──────────────┐
                         │   Tier 1: OneCompiler API   │
                         └──────────────┬──────────────┘
                                        │
                               (Fails / Out of Credits)
                                        │
                         ┌──────────────▼──────────────┐
                         │  Tier 2: Docker Sandbox     │
                         └──────────────┬──────────────┘
                                        │
                           (Docker Socket Unavailable)
                                        │
                         ┌──────────────▼──────────────┐
                         │  Tier 3: Local Bare-Metal   │
                         └─────────────────────────────┘
```

### Docker Sandbox Isolation Rules:
When code runs in Tier 2, `dockerode` spawns an isolated Docker container with strict runtime bounds:

| Constraint | Value / Mechanism | Purpose |
|---|---|---|
| **Networking** | `--network none` | Prevents malicious code from making outgoing requests or fetching payloads |
| **Memory Cap** | `128 MB` (No swap) | Blocks memory leak exploits and OOM attacks |
| **CPU Limit** | `0.5 vCPU` | Prevents CPU starvation |
| **Wall Timeout** | `8 Seconds` | Hard timeout; kills long-running or infinite loops (Time Limit Exceeded) |
| **Fork Limit** | `--pids-limit 64` | Defends against fork bomb exploits |
| **Privileges** | `no-new-privileges` | Blocks root privilege escalation |
| **Cleanup** | `AutoRemove: true` | Container auto-destroys immediately upon exit |

### Language Execution Runtimes:
* **Python / Python3**: `python:3.12-alpine` (`python3 main.py`)
* **Node.js / JavaScript**: `node:20-alpine` (`node index.js`)
* **C++**: `gcc:13-bookworm` (`g++ -O2 -o main main.cpp && ./main`)
* **Java**: `openjdk:17-slim` (`javac Main.java && java Main`)

---

## ⚔️ 4. Real-Time 1v1 Code Battles

The core real-time battle system is powered by Socket.IO (`roomSocket.js`).

### Flow of a 1v1 Battle:
1. **Lobby & Matchmaking**:
   - Players can create custom rooms or join public matchmaking queues (`/battles`).
   - Sockets join rooms identified by unique `roomId`.
2. **Game Start**:
   - Host initiates match -> server broadcasts problem payload to both players simultaneously.
   - Timer starts on both clients.
3. **Live Battle Updates**:
   - Real-time opponent status updates (e.g. typing indicators, testcases passed count).
   - Live match chat during the duel.
4. **Submission & Victory Logic**:
   - When a player clicks **Submit**, their code runs through `codeExecutionService.js` against all testcases.
   - First player to pass **100% of testcases** wins!
   - Win/Loss updates user Elo rating (`rating`), win/loss counters (`wins`, `losses`), and records battle in `battleHistory`.
5. **Anti-Cheat & Suspicion Score**:
   - Tracks copy-paste events, tab switches, and submission timing during duels.
   - Calculates a `suspicionScore` per battle and updates `careerSuspicion` on user profile. If suspicion thresholds are breached, automatic battle flagging or bans are triggered.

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
  - Interactive solved problem difficulty distribution charts (*Easy / Medium / Hard*).
  - Solve activity calendar heatmap.
  - Complete history of past 1v1 battle duels.

---

## 🛡️ 8. Admin Panel (`/admin`)

* Protected route requiring admin role (`isAdmin: true`).
* **Problem Creation & Management**: Upload new coding problems, define inputs/outputs, testcase sets, time limits, and point values.
* **User Moderation**: View flagged battle logs, manage user bans (`battleBanned`), and review suspicion scores.

---

## 📁 9. Key Directory Structure

```text
cb handdrawn theme/
├── backend/
│   ├── config/              # Database connection setup
│   ├── controllers/         # API controllers (auth, problem, submission, etc.)
│   ├── middleware/          # JWT authentication middleware
│   ├── models/              # Mongoose schemas (User, OTP, Problem, Post, etc.)
│   ├── routes/              # Express API route definitions
│   ├── services/            # Code execution engine & email delivery service
│   ├── socket/              # Real-time room battle socket handlers
│   ├── Dockerfile           # Backend Node.js + Docker CLI container image
│   └── server.js            # Main Express & Socket.IO server entrypoint
│
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios instance & HTTP interceptors
│   │   ├── components/      # Reusable UI components (AuthForm, Navbar, OtpModal, etc.)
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
