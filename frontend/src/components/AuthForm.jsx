import { useState } from 'react';
import { Loader2, Eye, EyeOff, Mail, User, Lock, Swords } from 'lucide-react';
import { radius } from '../design-tokens';

export default function AuthForm({ type, onSubmit, isLoading, error }) {
  const isLogin = type === 'login';
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const wobbly = { borderRadius: radius.wobblyMd };

  return (
    <div
      className="card-tape"
      style={{
        width: '100%',
        maxWidth: 440,
        margin: '0 auto',
        background: 'var(--bg-raised)',
        border: '3px solid var(--border)',
        boxShadow: 'var(--shadow)',
        position: 'relative',
        overflow: 'visible',
        transform: 'rotate(-0.5deg)',
        animation: 'enter-up 0.4s cubic-bezier(0.22,1,0.36,1) forwards',
        ...wobbly,
      }}
    >
      <div style={{ padding: '2.5rem 2.5rem 1.5rem', position: 'relative' }}>
        <div style={{
          width: 52, height: 52,
          background: 'var(--bg-postit)',
          border: '2px solid var(--border)',
          borderRadius: radius.wobblySm,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '1.5rem',
          boxShadow: 'var(--shadow-sm)',
          transform: 'rotate(2deg)',
        }}>
          <Swords style={{ width: 24, height: 24, color: 'var(--accent)' }} strokeWidth={2.5} />
        </div>

        <div style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '0.9rem',
          color: 'var(--text-3)',
          marginBottom: '0.5rem',
        }}>
          {isLogin ? '✏️ welcome back, coder!' : '✏️ join the sketch pad'}
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.2rem',
          fontWeight: 700,
          color: 'var(--text-1)',
          marginBottom: '0.4rem',
          lineHeight: 1.1,
        }}>
          {isLogin ? 'Sign In' : 'Create Account'}
        </h3>

        <p style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '1rem',
          color: 'var(--text-3)',
        }}>
          {isLogin
            ? 'Enter your credentials to jump back in'
            : 'Scribble your details and start battling'}
        </p>
      </div>

      <div style={{ padding: '0 2.5rem 2.5rem', position: 'relative' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!isLogin && (
            <div>
              <label
                htmlFor="username"
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontFamily: 'var(--font-ui)', fontSize: '0.95rem',
                  color: focused === 'username' ? 'var(--secondary)' : 'var(--text-3)',
                  marginBottom: '0.5rem', transition: 'color 0.15s',
                }}
              >
                <User style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Username
              </label>
              <input
                id="username"
                type="text"
                name="username"
                autoComplete="username"
                required
                value={formData.username}
                onChange={handleChange}
                onFocus={() => setFocused('username')}
                onBlur={() => setFocused(null)}
                className="input-field"
                placeholder="johndoe"
                style={{ borderColor: focused === 'username' ? 'var(--secondary)' : undefined }}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: 'var(--font-ui)', fontSize: '0.95rem',
                color: focused === 'email' ? 'var(--secondary)' : 'var(--text-3)',
                marginBottom: '0.5rem', transition: 'color 0.15s',
              }}
            >
              <Mail style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              className="input-field"
              placeholder="m@example.com"
              style={{ borderColor: focused === 'email' ? 'var(--secondary)' : undefined }}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: 'var(--font-ui)', fontSize: '0.95rem',
                color: focused === 'password' ? 'var(--secondary)' : 'var(--text-3)',
                marginBottom: '0.5rem', transition: 'color 0.15s',
              }}
            >
              <Lock style={{ width: 14, height: 14 }} strokeWidth={2.5} /> Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                required
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                className="input-field"
                style={{ paddingRight: '44px', borderColor: focused === 'password' ? 'var(--secondary)' : undefined }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--text-3)', background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.15s', padding: 0,
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
              >
                {showPassword
                  ? <EyeOff style={{ width: 16, height: 16 }} strokeWidth={2.5} />
                  : <Eye style={{ width: 16, height: 16 }} strokeWidth={2.5} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.95rem',
              color: 'var(--accent)',
              background: 'rgba(255, 77, 77, 0.08)',
              border: '2px solid var(--accent)',
              padding: '10px 14px',
              borderRadius: radius.wobblySm,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              animation: 'enter-up 0.3s ease',
            }}>
              <span style={{ fontWeight: 700 }}>!</span> {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
            style={{
              marginTop: '0.5rem',
              opacity: isLoading ? 0.6 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              borderRadius: radius.wobblySm,
            }}
          >
            {isLoading && <Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />}
            {isLogin ? 'Let\'s Go!' : 'Join the Battle'}
          </button>
        </form>
      </div>
    </div>
  );
}
