import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Trophy, Map, Calendar, Swords, CheckCircle, XCircle, Clock, Target, Flame, Shield } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

function AnimatedRing({ value, max, color, size = 80, strokeWidth = 5 }) {
  const radiusVal = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radiusVal;
  const progress = max > 0 ? value / max : 0;
  const offset = circumference - (progress * circumference);

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={radiusVal} fill="none" stroke="var(--bg-inset)" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={radiusVal}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)' }}
      />
    </svg>
  );
}

function Label({ children }) {
  return (
    <div style={{
      fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700,
      color: 'var(--text-2)', marginBottom: '0.5rem',
    }}>{children}</div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  const wobbly = { borderRadius: radius.wobblyMd };
  const wobblySm = { borderRadius: radius.wobblySm };

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) { navigate('/login'); return; }
      try {
        const response = await api.get('/api/users/me');
        setUserProfile(response.data);
      } catch (error) {
        console.error('Failed to fetch user profile', error);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserProfile();
  }, [navigate]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', height: 'calc(100vh - 3.5rem)', alignItems: 'center', justifyContent: 'center' }}>
        <div className="sketch-spinner" />
      </div>
    );
  }

  const {
    username = 'Coder', rating = 1200, wins = 0, losses = 0,
    practiceStats = { easy: 0, medium: 0, hard: 0 }, totalSolved = 0,
    email = 'coder@example.com', battleHistory = [],
    careerSuspicion = 0, createdAt,
  } = userProfile || {};

  const winRate = (wins + losses) > 0 ? Math.round((wins / (wins + losses)) * 100) : 0;

  const statRings = [
    { label: 'Easy', count: practiceStats.easy, color: 'var(--easy)' },
    { label: 'Medium', count: practiceStats.medium, color: 'var(--medium)' },
    { label: 'Hard', count: practiceStats.hard, color: 'var(--hard)' },
  ];

  const suspicionColor = careerSuspicion >= 40 ? 'var(--accent)' : careerSuspicion >= 20 ? 'var(--medium)' : 'var(--secondary)';

  return (
    <div className="page-wrap page-enter">
      <div className="section-label" style={{ marginBottom: '1.5rem' }}>
        <User style={{ width: 14, height: 14 }} /> Profile
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

          {/* Avatar card */}
          <div className="card" style={{ ...wobbly, padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ position: 'relative', width: 80, height: 80, margin: '1rem auto 1rem' }}>
              <div className="icon-circle" style={{ width: 80, height: 80, borderRadius: radius.wobblySm, borderColor: 'var(--accent)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--accent)' }}>
                  {username[0]?.toUpperCase()}
                </span>
              </div>
              <div style={{ position: 'absolute', bottom: 4, right: 4, width: 14, height: 14, borderRadius: '50%', background: 'var(--secondary)', border: '2px solid var(--bg-raised)' }} />
            </div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.2rem' }}>
              {username}
            </h2>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-3)', marginBottom: '1.25rem' }}>{email}</p>

            {/* Rating */}
            <div className="card" style={{ ...wobblySm, padding: '10px', background: 'var(--bg-postit)', boxShadow: 'none', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Trophy style={{ width: 16, height: 16, color: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)', fontSize: '1.1rem' }}>
                {rating}
              </span>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)' }}>ELO</span>
            </div>

            {/* W/L/WR */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {[
                { label: 'Wins', val: wins, color: 'var(--secondary)' },
                { label: 'Losses', val: losses, color: 'var(--accent)' },
                { label: 'Win Rate', val: `${winRate}%`, color: 'var(--secondary)' },
              ].map(s => (
                <div key={s.label} className="card" style={{ ...wobblySm, padding: '0.75rem 0.5rem', textAlign: 'center', boxShadow: 'none', background: 'var(--bg-inset)' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: s.color }}>{s.val}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-3)', marginTop: '2px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Career suspicion */}
          <div className="card" style={{ ...wobbly, padding: '1.5rem' }}>
            <Label>Career Suspicion</Label>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-3)' }}>Detection Score</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: suspicionColor }}>
                {careerSuspicion}%
              </span>
            </div>
            <div style={{ height: 8, background: 'var(--bg-inset)', borderRadius: radius.wobblySm, overflow: 'hidden', marginBottom: '0.5rem', border: '1px solid var(--border)' }}>
              <div style={{
                height: '100%',
                width: `${careerSuspicion}%`,
                background: suspicionColor,
                borderRadius: radius.wobblySm,
                transition: 'width 1s cubic-bezier(0.22,1,0.36,1)',
              }} />
            </div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', textAlign: 'center' }}>
              {careerSuspicion >= 40 ? '⚠ High suspicion rating' : careerSuspicion >= 20 ? 'Mild suspicious activity' : '🛡 Fair play record'}
            </p>
          </div>

          {/* About */}
          <div className="card" style={{ ...wobbly, padding: '1.5rem' }}>
            <Label>About</Label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { icon: Map, val: 'Earth' },
                { icon: Calendar, val: createdAt ? new Date(createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently joined' },
                { icon: Swords, val: `${wins + losses} battles played` },
              ].map(({ icon: Icon, val }) => (
                <div key={val} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="icon-circle" style={{ width: 28, height: 28, ...wobblySm }}>
                    <Icon style={{ width: 13, height: 13, color: 'var(--text-3)' }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-2)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

          {/* Problem stats */}
          <div className="card" style={{ ...wobbly, padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '2px dashed var(--border)' }}>
              <Target style={{ width: 16, height: 16, color: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>Problem Solving Statistics</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
              {statRings.map(stat => (
                <div
                  key={stat.label}
                  className="card"
                  style={{
                    ...wobblySm,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    padding: '1.25rem 1rem', background: 'var(--bg-inset)', boxShadow: 'none',
                    borderColor: stat.color, cursor: 'default',
                  }}
                >
                  <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
                    <AnimatedRing value={stat.count} max={Math.max(totalSolved, 1)} color={stat.color} size={76} strokeWidth={5} />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-1)' }}>{stat.count}</span>
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: stat.color }}>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ ...wobblySm, padding: '1rem 1.25rem', background: 'var(--bg-postit)', boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Flame style={{ width: 16, height: 16, color: 'var(--secondary)' }} />
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-2)' }}>Total problems solved</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.75rem', color: 'var(--secondary)' }}>{totalSolved}</span>
            </div>
          </div>

          {/* Battle history */}
          <div className="card" style={{ ...wobbly, padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '2px dashed var(--border)' }}>
              <Swords style={{ width: 16, height: 16, color: 'var(--accent)' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-1)' }}>Recent Battles</span>
            </div>

            {battleHistory.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', textAlign: 'center' }}>
                <div className="icon-circle" style={{ width: 48, height: 48, marginBottom: '1rem', ...wobblySm }}>
                  <Shield style={{ width: 20, height: 20, color: 'var(--text-4)' }} />
                </div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-3)' }}>No battles yet</p>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-4)', marginTop: '0.25rem' }}>Start a 1v1 battle to see history</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[...battleHistory].reverse().slice(0, 10).map((b, i) => (
                  <div
                    key={i}
                    className="card"
                    style={{
                      ...wobblySm,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '12px 14px',
                      background: b.result === 'win' ? 'rgba(45, 93, 161, 0.06)' : 'rgba(255, 77, 77, 0.06)',
                      borderColor: b.result === 'win' ? 'var(--secondary)' : 'var(--accent)',
                      boxShadow: 'none',
                      animation: `enter-up 0.4s ease forwards`,
                      animationDelay: `${i * 0.04}s`,
                      opacity: 0,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="icon-circle" style={{ width: 32, height: 32, ...wobblySm, borderColor: b.result === 'win' ? 'var(--secondary)' : 'var(--accent)' }}>
                        {b.result === 'win'
                          ? <CheckCircle style={{ width: 16, height: 16, color: 'var(--secondary)' }} />
                          : <XCircle style={{ width: 16, height: 16, color: 'var(--accent)' }} />}
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: b.result === 'win' ? 'var(--secondary)' : 'var(--accent)', textTransform: 'capitalize' }}>
                            {b.result}
                          </span>
                          {b.flagged && (
                            <span className="badge badge-hot" style={{ fontSize: '0.65rem', cursor: 'help' }}
                              title={b.flags?.join(' • ')}>
                              🚩 Flagged ({b.suspicionScore}%)
                            </span>
                          )}
                        </div>
                        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)' }}>
                          vs {b.opponentId ? String(b.opponentId).substring(0, 12) : 'Unknown'}
                        </p>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-2)', marginBottom: '2px' }}>{b.solvedCount ?? 0} solved</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-4)' }}>
                        <Clock style={{ width: 10, height: 10 }} />
                        {b.timeTaken ? `${(b.timeTaken / 1000).toFixed(1)}s` : '—'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
