import { useState } from 'react';
import { Loader2, Eye, EyeOff, Mail, User, Lock, Swords } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import { radius } from '../design-tokens';

/**
 * AuthForm
 * Props:
 *   type        – 'login' | 'signup'
 *   onSubmit    – fn(formData)
 *   onGoogle    – fn(credentialResponse)  (optional – hides button if not provided)
 *   isLoading   – bool
 *   error       – string | null
 */
export default function AuthForm({ type, onSubmit, onGoogle, isLoading, error }) {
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

  // Google One-Tap / Code flow via @react-oauth/google
  const googleLogin = useGoogleLogin({
    onSuccess: (tokenResponse) => onGoogle && onGoogle(tokenResponse),
    onError: () => {},
    flow: 'implicit',
  });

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

        {/* ── Google Sign-In Button ───────────────────────────────────────── */}
        {onGoogle && (
          <>
            <button
              type="button"
              onClick={() => googleLogin()}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1rem',
                background: 'var(--bg)',
                border: '2px solid var(--border)',
                borderRadius: radius.wobblySm,
                cursor: 'pointer',
                fontFamily: 'var(--font-ui)',
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--text-1)',
                transition: 'border-color 0.15s, box-shadow 0.15s, transform 0.1s',
                boxShadow: 'var(--shadow-sm)',
                marginBottom: '1rem',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--secondary)';
                e.currentTarget.style.boxShadow = '3px 3px 0 var(--secondary)';
                e.currentTarget.style.transform = 'translate(-1px,-1px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              {/* Google SVG icon */}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" fill="#34A853"/>
                <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z" fill="#FBBC05"/>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem',
            }}>
              <div style={{ flex: 1, height: 2, borderTop: '2px dashed var(--border)' }} />
              <span style={{
                fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-3)',
              }}>or</span>
              <div style={{ flex: 1, height: 2, borderTop: '2px dashed var(--border)' }} />
            </div>
          </>
        )}

        {/* ── Email / Password Form ───────────────────────────────────────── */}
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
            {isLogin ? "Let's Go!" : 'Send Verification Code'}
          </button>
        </form>
      </div>
    </div>
  );
}
