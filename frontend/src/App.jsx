import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VerifyEmail from './pages/VerifyEmail';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import ProblemSolve from './pages/ProblemSolve';
import Battles from './pages/Battles';
import Battle from './pages/Battle';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Streaks from './pages/Streaks';
import AdminPanel from './pages/AdminPanel';
import Forum from './pages/Forum';
import DailyChallenge from './pages/DailyChallenge';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative" style={{ background: 'var(--bg)', color: 'var(--text-1)' }}>
        <Navbar />
        <main className="flex-1 flex flex-col relative z-[1]">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/practice/:problemId" element={<ProblemSolve />} />
            <Route path="/battles" element={<Battles />} />
            <Route path="/battle/:roomId" element={<Battle />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/streaks" element={<Streaks />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/daily-challenge" element={<DailyChallenge />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
