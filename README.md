# ⚔️ CodeBattle (Handdrawn Theme)

Welcome to **CodeBattle**! This is a real-time multiplayer competitive programming platform designed with a unique, playful **hand-drawn sketch UI theme**. Say goodbye to cold, corporate grids and dark-mode coding environments, and hello to an interactive experience that looks like it was drawn in a notebook!

---

## 🎨 Design Philosophy
CodeBattle stands out by embracing a **hand-drawn/comic design aesthetic**:
* **Wobbly Elements:** Custom border-radii mimic natural hand-drawn lines on buttons, containers, and borders.
* **Paper Textures & Accents:** Post-it styles, sketch tapes, typewriter fonts, and custom sketchy accents give a tactile feel.
* **Interactive Micro-animations:** Playful hover states, spinning loaders, and typewriter animations bring the pages to life.

---

## 🚀 Key Features

1. **Real-Time 1v1 Battles (`socket.io`):** Synchronous competitive programming duels. Match up against developers globally; the first to write and execute a solution passing all test cases wins!
2. **In-Browser Monaco IDE:** Powered by the Monaco Editor. Enjoy autocomplete, syntax highlighting, language selection (JavaScript, Python, C++, Java, Go), and instant run/submit feedback.
3. **Daily Challenges & Streak Tracking:** Complete challenges daily and track your coding habit via a visual grid and streak calendars.
4. **ELO Rating & Global Leaderboard:** Win battles to increase your rating and climb the leaderboards to prove your dominance.
5. **Community Forum:** Share solution write-ups, discuss algorithms, and communicate using full markdown support.
6. **Robust OTP Authentication:** Verify user emails safely with dynamic, numeric verification codes.
7. **Admin Dashboard:** Control room for managing system problems, checking reports, and regulating platform safety.

---

## 🛠️ Technology Stack

### Frontend
* **Core:** React, Vite (v7)
* **Styling:** Tailwind CSS, Vanilla CSS + Handdrawn Design Tokens
* **IDE:** Monaco Editor (`@monaco-editor/react`)
* **Real-time Communication:** Socket.io Client
* **HTTP Requests:** Axios

### Backend
* **Runtime & Framework:** Node.js, Express
* **Database:** MongoDB (via Mongoose)
* **Real-time Server:** Socket.io
* **Email & OTP Delivery:** Nodemailer (Gmail SMTP fallback) and Resend API
* **Security:** JSON Web Tokens (JWT) for authentication, bcrypt for hashing passwords/OTPs
* **Code Execution:** Sandboxed code execution integration via OneCompiler API

---

## 📁 Project Structure

```text
├── backend/
│   ├── config/             # DB and system configuration
│   ├── controllers/        # Route controllers (auth, battles, forum, etc.)
│   ├── middleware/         # Auth, admin, validation middlewares
│   ├── models/             # Mongoose schemas (User, Problem, Post, etc.)
│   ├── routes/             # Express API routes
│   ├── scripts/            # Database migrations
│   ├── services/           # Email and background services
│   ├── socket/             # Socket event handlers for battles
│   ├── seedProblems.js     # Seeds problems into MongoDB
│   └── server.js           # Server startup script
│
├── frontend/
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── api/            # Axios instance and API utilities
│   │   ├── components/     # Reusable components (IDE, Navbar, AuthForm)
│   │   ├── pages/          # Page layouts (Battle, Forum, Dashboard, Profile, etc.)
│   │   ├── design-tokens.js# Theme parameters (wobbly borders, font weights)
│   │   ├── socket.js       # Global socket manager
│   │   ├── index.css       # Core design styles and utilities
│   │   └── App.jsx         # App router and layouts
│   └── vite.config.js      # Vite compilation configurations
```

---

## ⚙️ Getting Started & Installation

### Prerequisites
* **Node.js** (v16+ recommended)
* **MongoDB** (local installation or MongoDB Atlas instance)

---

### Step 1: Backend Setup & Configuration

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` root directory (or copy from `.env.example`). Configure the variables:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   JWT_SECRET=your_jwt_secret_key
   ONECOMPILER_API_KEY=your_onecompiler_api_key
   CORS_ORIGIN=http://localhost:5174
   RESEND_API_KEY=your_resend_api_key
   EMAIL_FROM=CodeBattle <onboarding@resend.dev>
   GMAIL_USER=your_gmail_user
   GMAIL_APP_PASSWORD=your_gmail_app_password
   ```

---

### Step 2: Database Seeding
To populate your MongoDB database with coding problems (Easy, Medium, Hard), run the seeding script:
```bash
npm run seed
```

---

### Step 3: Frontend Setup & Configuration

1. Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend/` root directory (or copy from `.env.example`):
   ```env
   VITE_API_URL=http://localhost:3000
   ```

---

### Step 4: Running the Applications

#### Start the Backend API Server:
```bash
cd backend
npm run dev
```

#### Start the Frontend Web Server:
```bash
cd frontend
npm run dev -- --port 5174
```
Open **`http://localhost:5174`** in your browser to start coding and battling!

---

## 🔑 OTP Email Verification & Testing Mode
If you are running the project locally and do not have an active SMTP or Resend setup:
1. Register/Signup as a new user.
2. The verification email sending might fail, but **the OTP will automatically print to your backend terminal logs**:
   ```text
   🔑 [OTP Verification] Code for your-email@example.com: 123456
   ```
3. Use that printed 6-digit code in the frontend input boxes to complete your email verification successfully!

---

## 🛡️ License
Distributed under the ISC License. See `LICENSE` for more information.