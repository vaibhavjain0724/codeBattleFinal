import { useEffect, useState } from 'react';
import { Trophy, Medal, Crown, Sparkles, Swords } from 'lucide-react';
import api from '../api/axios';

const PODIUM_CONFIG = [
  { color: 'var(--accent)', border: 'var(--accent)', bg: 'var(--bg-postit)', icon: Crown },
  { color: 'var(--text-2)', border: 'var(--border)', bg: 'var(--bg-inset)', icon: Medal },
  { color: 'var(--medium)', border: 'var(--medium)', bg: 'rgba(255, 249, 196, 0.5)', icon: Medal },
];

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get('/api/users/leaderboard');
        setUsers(res.data);
      } catch (err) {
        console.error('Failed to fetch leaderboard', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', height: 'calc(100vh - 4rem)', alignItems: 'center', justifyContent: 'center' }}>
        <div className="sketch-spinner" />
      </div>
    );
  }

  return (
    <div className="page-wrap-narrow page-enter">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="section-label">Rankings</div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
          fontWeight: 700, lineHeight: 1.1,
          color: 'var(--text-1)', marginBottom: '1rem',
        }}>
          Leader<span style={{ color: 'var(--accent)' }}>board</span>
        </h1>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', color: 'var(--text-3)', maxWidth: 400, margin: '0 auto', lineHeight: 1.6 }}>
          Top coders ranked by battle rating. Climb the ranks and prove your skill.
        </p>
      </div>

      {/* Podium — top 3 */}
      {users.length >= 3 && (
        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem', padding: '0.75rem', background: 'transparent', border: 'none', boxShadow: 'none' }}>
          {[1, 0, 2].map(idx => {
            const u = users[idx];
            const rank = idx + 1;
            const cfg = PODIUM_CONFIG[idx];
            const Icon = cfg.icon;
            const isFirst = idx === 0;
            return (
              <div
                key={u._id}
                className="card"
                style={{
                  background: cfg.bg,
                  padding: '2rem 1.25rem',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                  position: 'relative', overflow: 'hidden',
                  marginTop: isFirst ? 0 : '1.5rem',
                  transform: isFirst ? 'rotate(-1deg)' : 'rotate(0.5deg)',
                  animation: `enter-up 0.5s ease forwards`,
                  animationDelay: `${idx * 0.08}s`,
                  opacity: 0,
                }}
              >
                {/* Top border */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: cfg.color }} />

                <div style={{ position: 'relative', marginBottom: '1rem' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%',
                    background: cfg.bg, border: `2px solid ${cfg.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon style={{ width: 22, height: 22, color: cfg.color }} />
                  </div>
                  <div style={{
                    position: 'absolute', bottom: -4, right: -4,
                    width: 22, height: 22, borderRadius: 4,
                    background: 'var(--bg-elevated)', border: `1px solid ${cfg.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 700,
                    color: cfg.color,
                  }}>
                    {rank}
                  </div>
                </div>

                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-1)', marginBottom: '0.25rem' }}>{u.username}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.75rem', color: cfg.color, letterSpacing: '-0.02em', lineHeight: 1 }}>{u.rating}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--text-4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>rating</div>

                <div style={{ display: 'flex', gap: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                  <span style={{ color: 'var(--neon)' }}>{u.wins}W</span>
                  <span style={{ color: 'var(--hot)' }}>{u.losses}L</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full table */}
      <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '60px 1fr 100px 80px 80px 80px',
          padding: '10px 20px',
          background: 'var(--bg-elevated)',
          borderBottom: '1px solid var(--border)',
          fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
          fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em',
          color: 'var(--text-3)',
        }}>
          <span>Rank</span>
          <span>Player</span>
          <span style={{ textAlign: 'right' }}>Rating</span>
          <span style={{ textAlign: 'right' }}>Wins</span>
          <span style={{ textAlign: 'right' }}>Solved</span>
          <span style={{ textAlign: 'right' }}>Streak</span>
        </div>

        {/* Rows */}
        {users.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-4)' }}>
            // no_users_found
          </div>
        ) : (
          users.map((u, i) => {
            const rank = i + 1;
            const cfg = PODIUM_CONFIG[i] || null;
            return (
              <div
                key={u._id}
                style={{
                  display: 'grid', gridTemplateColumns: '60px 1fr 100px 80px 80px 80px',
                  padding: '14px 20px',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border)',
                  background: rank <= 3 ? cfg?.bg : 'transparent',
                  transition: 'background 0.15s ease',
                  cursor: 'default',
                  animation: `enter-up 0.4s ease forwards`,
                  animationDelay: `${i * 0.04}s`,
                  opacity: 0,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-raised)'}
                onMouseLeave={e => e.currentTarget.style.background = rank <= 3 ? cfg?.bg : 'transparent'}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1rem',
                  color: rank <= 3 ? cfg.color : 'var(--text-3)',
                }}>
                  {rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : `#${rank}`}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 4, flexShrink: 0,
                    background: rank <= 3 ? cfg.bg : 'var(--bg-elevated)',
                    border: `1px solid ${rank <= 3 ? cfg.border : 'var(--border)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.8rem',
                    color: rank <= 3 ? cfg.color : 'var(--text-2)',
                  }}>
                    {u.username?.[0]?.toUpperCase() || '?'}
                  </div>
                  <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 600, color: 'var(--text-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.username}</span>
                </div>

                <span style={{
                  textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700,
                  color: rank <= 3 ? cfg.color : 'var(--amber)',
                }}>
                  {u.rating}
                </span>

                <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                  <span style={{ color: 'var(--neon)' }}>{u.wins || 0}</span>
                  <span style={{ color: 'var(--text-4)', margin: '0 2px' }}>/</span>
                  <span style={{ color: 'var(--hot)' }}>{u.losses || 0}</span>
                </div>

                <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-2)' }}>{u.totalSolved || 0}</span>

                <span style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--amber)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                  {u.currentStreak || 0} 🔥
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
