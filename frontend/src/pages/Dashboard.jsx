import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trophy, LayoutList, Swords, Activity, Clock, ChevronRight, ArrowUpRight, Target, Flame, Sparkles, Terminal } from 'lucide-react';
import api from '../api/axios';

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 4rem)', alignItems: 'center', justifyContent: 'center' }}>
      <div className="sketch-spinner" />
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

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

  if (isLoading) return <LoadingSpinner />;

  const { username = 'Coder', rating = 1200, practiceStats = { easy: 0, medium: 0, hard: 0 }, totalSolved = 0 } = userProfile || {};

  const diffCards = [
    { label: 'Easy', count: practiceStats.easy, color: 'var(--easy)', dimColor: 'rgba(45, 93, 161, 0.08)', borderColor: 'rgba(45, 93, 161, 0.25)' },
    { label: 'Medium', count: practiceStats.medium, color: 'var(--medium)', dimColor: 'rgba(255, 249, 196, 0.8)', borderColor: 'rgba(201, 168, 0, 0.4)' },
    { label: 'Hard', count: practiceStats.hard, color: 'var(--hard)', dimColor: 'rgba(255, 77, 77, 0.08)', borderColor: 'rgba(255, 77, 77, 0.25)' },
  ];

  const quickLinks = [
    {
      to: '/practice',
      icon: Terminal,
      title: 'Practice Arena',
      desc: 'Solve algorithms at your own pace.',
      color: 'var(--ice)',
      borderColor: 'rgba(0,212,255,0.25)',
    },
    {
      to: '/battles',
      icon: Swords,
      title: '1v1 Battle',
      desc: 'Compete against others in real-time.',
      color: 'var(--hot)',
      borderColor: 'rgba(255,61,0,0.25)',
    },
    {
      to: '/daily-challenge',
      icon: Sparkles,
      title: 'AI Daily Challenge',
      desc: 'Race the RoboCoder AI for today\'s challenge.',
      color: 'var(--amber)',
      borderColor: 'rgba(245,166,35,0.25)',
    },
  ];

  return (
    <div className="page-wrap page-enter">
      {/* Header */}
      <div style={{ marginBottom: '2.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
        <div>
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>
            Dashboard
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            fontWeight: 700, lineHeight: 1.1,
            color: 'var(--text-1)', marginBottom: '0.4rem',
          }}>
            Welcome back, <span style={{ color: 'var(--accent)' }}>{username}</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1.05rem', color: 'var(--text-3)' }}>
            Ready to conquer new challenges today?
          </p>
        </div>

        {/* Rating badge */}
        <div className="card" style={{
          display: 'flex', alignItems: 'center', gap: 12,
          background: 'var(--bg-postit)',
          padding: '10px 18px',
        }}>
          <Trophy style={{ width: 20, height: 20, color: 'var(--accent)' }} strokeWidth={2.5} />
          <div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)' }}>Rating</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--accent)' }}>{rating}</div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
        {/* Stat summary — spans 2 columns */}
        <div className="card card-bracket" style={{ gridColumn: 'span 2', padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.5rem', position: 'relative' }}>
            <Target style={{ width: 18, height: 18, color: 'var(--accent)' }} strokeWidth={2.5} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>
              Problem Solving Stats
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '1rem', position: 'relative' }}>
            {/* Total solved */}
            <div className="card" style={{
              padding: '1.25rem',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', background: 'var(--bg-postit)',
            }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)', marginBottom: '0.5rem' }}>Total</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '3rem', color: 'var(--secondary)', lineHeight: 1 }}>{totalSolved}</div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-4)', marginTop: '0.25rem' }}>solved</div>
            </div>

            {/* By difficulty */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
              {diffCards.map(stat => (
                <div
                  key={stat.label}
                  className="card"
                  style={{
                    background: stat.dimColor,
                    borderColor: stat.borderColor,
                    padding: '1rem',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                    transition: 'transform 0.1s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'rotate(1deg)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                >
                  <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.85rem', color: stat.color, marginBottom: '0.5rem' }}>{stat.label}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2rem', color: 'var(--text-1)', lineHeight: 1 }}>{stat.count}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick actions — spans 1 column with 3 rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {quickLinks.map(link => {
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="card"
                style={{
                  flex: 1,
                  display: 'flex', flexDirection: 'column',
                  padding: '1.25rem',
                  borderColor: link.borderColor,
                  textDecoration: 'none',
                  transition: 'all 0.1s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'rotate(-0.5deg)';
                  e.currentTarget.style.borderColor = link.color;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = link.borderColor;
                }}
              >
                <div className="icon-circle" style={{
                  width: 38, height: 38,
                  marginBottom: '0.75rem',
                  color: link.color,
                  background: link.color === 'var(--ice)' ? 'rgba(45, 93, 161, 0.1)' : link.color === 'var(--hot)' ? 'rgba(255, 77, 77, 0.1)' : 'var(--bg-postit)',
                }}>
                  <Icon style={{ width: 18, height: 18 }} strokeWidth={2.5} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-1)' }}>{link.title}</span>
                  <ArrowUpRight style={{ width: 16, height: 16, color: 'var(--text-3)' }} strokeWidth={2.5} />
                </div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-3)', lineHeight: 1.5 }}>{link.desc}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '2px dashed var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Clock style={{ width: 18, height: 18, color: 'var(--secondary)' }} strokeWidth={2.5} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-1)' }}>
              Recent Activity
            </span>
          </div>
          <Link to="/profile" className="sketch-link" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.95rem' }}>
            View full profile <ChevronRight style={{ width: 16, height: 16 }} strokeWidth={2.5} />
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', textAlign: 'center' }}>
          <div className="icon-circle" style={{ width: 56, height: 56, marginBottom: '1rem' }}>
            <Activity style={{ width: 24, height: 24, color: 'var(--text-4)' }} strokeWidth={2.5} />
          </div>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '1rem', color: 'var(--text-3)', marginBottom: '0.25rem' }}>
            No recent activity
          </p>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--text-4)', marginBottom: '1.25rem' }}>
            Start solving problems to track progress
          </p>
          <Link to="/practice" className="btn-primary" style={{ fontSize: '0.8rem', padding: '9px 20px' }}>
            <Flame style={{ width: 14, height: 14 }} />
            Go to Practice Arena
          </Link>
        </div>
      </div>
    </div>
  );
}
