import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, LayoutList, Swords, User, Zap, Trophy, Flame, Shield, MessageSquare, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';
import { radius } from '../design-tokens';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem('token');
  const [scrolled, setScrolled] = useState(false);

  const currentRoom = localStorage.getItem('currentRoom');
  const isOnBattlePage = location.pathname.startsWith('/battle/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentRoom');
    localStorage.removeItem('battleData');
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutList },
    { name: 'Practice', path: '/practice', icon: Terminal },
    { name: '1v1 Battles', path: '/battles', icon: Swords },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Streaks', path: '/streaks', icon: Flame },
    { name: 'Forum', path: '/forum', icon: MessageSquare },
  ];

  const wobbly = { borderRadius: radius.wobblySm };

  return (
    <nav
      style={{
        background: scrolled ? 'rgba(253, 251, 247, 0.95)' : 'var(--bg)',
        borderBottom: '2px solid var(--border)',
        boxShadow: scrolled ? '0 3px 0 var(--border)' : 'none',
        transition: 'all 0.2s ease',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
      }}
    >
      <div className="max-w-7xl mx-auto flex h-16 items-center px-4 md:px-6" style={{ gap: '24px' }}>
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div
            style={{
              width: 36,
              height: 36,
              background: 'var(--bg-postit)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--border)',
              boxShadow: 'var(--shadow-sm)',
              transform: 'rotate(-2deg)',
              transition: 'transform 0.1s ease',
              ...wobbly,
            }}
            className="group-hover:rotate-1"
          >
            <Swords className="h-4 w-4" strokeWidth={2.5} style={{ color: 'var(--text-1)' }} />
          </div>
          <span
            className="hidden sm:inline-block"
            style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-1)' }}
          >
            Code<span style={{ color: 'var(--accent)' }}>Battle</span>
          </span>
        </Link>

        <div className="flex flex-1 items-center" style={{ gap: '4px' }}>
          {isAuthenticated && (
            <div className="flex items-center mr-auto flex-wrap" style={{ gap: '4px' }}>
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      fontFamily: 'var(--font-ui)',
                      fontSize: '0.95rem',
                      textDecoration: 'none',
                      transition: 'all 0.1s ease',
                      background: isActive ? 'var(--bg-postit)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--text-2)',
                      borderBottom: isActive ? '2px solid var(--accent)' : '2px dashed transparent',
                      borderRadius: radius.wobblySm,
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.color = 'var(--text-1)';
                        e.currentTarget.style.background = 'var(--bg-inset)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.color = 'var(--text-2)';
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    <Icon style={{ width: 15, height: 15 }} strokeWidth={2.5} />
                    <span className="hidden md:inline">{link.name}</span>
                  </Link>
                );
              })}

              {currentRoom && !isOnBattlePage && (
                <Link
                  to={`/battle/${currentRoom}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    marginLeft: '8px',
                    background: 'rgba(255, 77, 77, 0.1)',
                    border: '2px solid var(--accent)',
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    boxShadow: 'var(--shadow-sm)',
                    transform: 'rotate(-1deg)',
                    ...wobbly,
                  }}
                >
                  <Zap style={{ width: 13, height: 13 }} strokeWidth={2.5} />
                  Return to Battle
                </Link>
              )}
            </div>
          )}

          <div className="flex items-center ml-auto" style={{ gap: '8px' }}>
            {isAuthenticated ? (
              <>
                <Link
                  to="/admin"
                  title="Admin Panel"
                  className="icon-circle"
                  style={{
                    width: 36, height: 36,
                    color: location.pathname === '/admin' ? 'var(--accent)' : 'var(--text-3)',
                    background: location.pathname === '/admin' ? 'var(--bg-postit)' : 'var(--bg-raised)',
                    ...wobbly,
                  }}
                >
                  <Shield style={{ width: 15, height: 15 }} strokeWidth={2.5} />
                </Link>
                <Link
                  to="/profile"
                  title="Profile"
                  className="icon-circle"
                  style={{
                    width: 36, height: 36,
                    color: location.pathname === '/profile' ? 'var(--accent)' : 'var(--text-2)',
                    background: location.pathname === '/profile' ? 'var(--bg-postit)' : 'var(--bg-raised)',
                    ...wobbly,
                  }}
                >
                  <User style={{ width: 15, height: 15 }} strokeWidth={2.5} />
                </Link>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="icon-circle"
                  style={{
                    width: 36, height: 36,
                    color: 'var(--text-3)',
                    background: 'var(--bg-raised)',
                    cursor: 'pointer',
                    ...wobbly,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.color = 'var(--accent)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.color = 'var(--text-3)';
                  }}
                >
                  <LogOut style={{ width: 15, height: 15 }} strokeWidth={2.5} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary" style={{ padding: '8px 18px', fontSize: '1rem', ...wobbly }}>
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary" style={{ padding: '8px 18px', fontSize: '1rem', ...wobbly }}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
