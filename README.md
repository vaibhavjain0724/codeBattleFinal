# ⚔️ CodeBattle (Handdrawn Theme)

Welcome to **CodeBattle**! A real-time multiplayer competitive programming platform built with a playful, tactile **hand-drawn sketch UI theme**. Say goodbye to cold, corporate grids and dark-mode coding environments, and hello to an interactive coding arena that feels like your personal notebook!

---

## 🎨 Design Philosophy
CodeBattle embraces a **hand-drawn/comic aesthetic**:
* **Wobbly Elements:** Custom border-radii mimic natural hand-drawn lines on buttons, containers, and cards.
* **Paper Textures & Accents:** Post-it notes, sketch tapes, typewriter fonts, and custom sketchy badges.
* **Micro-animations:** Playful hover states, custom spinners, and typewriter feedback bring the UI to life.

---

## 🚀 Key Features

1. **Ranked & Random Matchmaking (`socket.io`):** Jump straight into real-time 1v1 competitive coding duels. Choose your target difficulty (*Easy, Medium, Hard, Any*) or create private custom rooms with friends.
2. **In-Memory Concurrency Task Queue:** Submissions are managed through a Promise-based FIFO task queue (`queueService.js`) with concurrency control (`QUEUE_CONCURRENCY=2`), preventing server CPU saturation and third-party rate limits.
3. **API Rate Limiting (`express-rate-limit`):** Built-in reverse-proxy-aware rate limiting protecting all API routes (150 req/15 min) and code submission endpoints (5 submissions/min per IP).
4. **3-Tier Code Execution Pipeline:**
   * **Tier 1 (Judge0 Cloud API):** Primary free cloud compiler engine.
   * **Tier 2 (OneCompiler API):** Secondary cloud compilation fallback.
   * **Tier 3 (Local Bare-metal Execution):** Host process execution (`node`, `python3`, `g++`, `javac`).
5. **Direct Instant Authentication & Google OAuth 2.0:** Instant sign up with username, email, and password or one-click sign-in via Google OAuth, issuing 7-day secure JWTs.
6. **In-Browser Monaco IDE:** Syntax highlighting, language switching (JavaScript, Python, C++, Java), custom theme, and testcase runners.
7. **Anti-Cheat Detection System:** Real-time monitoring for suspicious tab switches, mass code pastes, fast typing, and identical code submission comparisons.
8. **Daily Challenges & Streak Tracking:** Solve daily rotated coding problems to build your streak and solve history.
9. **Global Leaderboards & Elo Rating:** Win matches to increase your ELO rating and climb the leaderboards.
10. **Community Forum & Admin Suite:** Markdown discussion posts, comment threads, and admin controls for problems and user bans.

---

## 🛠️ Technology Stack

### Frontend
* **Core:** React, Vite (v7), React Router (v7)
* **Styling:** Vanilla CSS with custom Handdrawn Sketch Design Tokens
* **IDE:** Monaco Editor (`@monaco-editor/react`)
* **Real-time:** Socket.io Client
* **HTTP Client:** Axios (with automatic token interceptors)
* **Icons:** Lucide React

### Backend
* **Runtime & Framework:** Node.js, Express
* **Database:** MongoDB (via Mongoose)
* **Real-time Server:** Socket.io
* **Concurrency & Traffic Control:** In-memory Promise task queue (`queueService.js`), `express-rate-limit`
* **Authentication:** JWT (JSON Web Tokens), `bcrypt`, `google-auth-library`
* **Code Execution:** Axios (Judge0 CE API & OneCompiler API) + Node `child_process`

---

## 📁 Project Structure

```text
├── backend/
│   ├── config/             # DB and system configuration
│   ├── controllers/        # Route controllers (auth, submissions, problems, posts)
│   ├── middleware/         # JWT auth and admin protection middlewares
│   ├── models/             # Mongoose schemas (User, Problem, Post)
│   ├── routes/             # Express API route endpoints
│   ├── services/           # Code execution engine & concurrency queue
│   ├── socket/             # Socket room and matchmaking handlers
│   ├── seedProblems.js     # Seeds coding problems into MongoDB
│   └── server.js           # Express + Socket.IO server entrypoint
│
├── frontend/
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── api/            # Axios instance and API utilities
│   │   ├── components/     # UI components (Monaco Editor, Navbar, AuthForm)
│   │   ├── pages/          # Pages (Battles, Battle Arena, Practice, Forum, Leaderboard)
│   │   ├── design-tokens.js# Handdrawn wobbly radii, theme variables
│   │   ├── socket.js       # Socket.io connection manager
│   │   ├── index.css       # Core sketch CSS styles and animations
│   │   └── App.jsx         # Client routing
│   └── vite.config.js      # Vite build configuration
│
├── docker-compose.yml       # Production/development Docker configuration
├── DEPLOYMENT.md            # Cloud deployment guide (Render, Vercel, VPS)
└── PROJECT_GUIDE.md         # Comprehensive architectural & technical guide
```

---

## ⚙️ Getting Started & Local Development

### Prerequisites
* **Node.js** (v18+ recommended)
* **MongoDB** (Local instance or MongoDB Atlas)

---

### Step 1: Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   npm install
   ```

2. Configure environment variables in `backend/.env` (or copy from `.env.example`):
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ONECOMPILER_API_KEY=your_onecompiler_api_key
   CORS_ORIGIN=http://localhost:5173,http://localhost:5174,http://localhost:80,http://localhost
   GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
   QUEUE_CONCURRENCY=2
   ```

3. Seed the problem collection:
   ```bash
   npm run seed
   ```

4. Start the backend development server:
   ```bash
   npm run dev
   ```

---

### Step 2: Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   npm install
   ```

2. Configure environment variables in `frontend/.env` (or copy from `.env.example`):
   ```env
   VITE_API_URL=http://localhost:3000
   VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   Open **`http://localhost:5173`** in your browser!

---

## 🐳 Docker Deployment

To build and run both the frontend and backend with Docker Compose:

```bash
docker compose up --build -d
```
* **Frontend:** `http://localhost:80`
* **Backend API:** `http://localhost:3000`

---

## 🛡️ License
Distributed under the ISC License. See `LICENSE` for more information.