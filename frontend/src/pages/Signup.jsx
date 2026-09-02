import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../api/axios';

export default function Signup() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // ── Direct Sign-Up ──────────────────────────────────────────────────────────
  const handleSignup = async (data) => {
    setIsLoading(true);
    setError('');
    try {
      const response = await api.post('/api/auth/signup', {
        username: data.username,
        email: data.email,
        password: data.password,
      });
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // ── Google Sign-Up ─────────────────────────────────────────────────────────
  const handleGoogle = async (tokenResponse) => {
    setError('');
    setIsLoading(true);
    try {
      const profileRes = await fetch(
        `https://www.googleapis.com/oauth2/v3/userinfo`,
        { headers: { Authorization: `Bearer ${tokenResponse.access_token}` } }
      );
      const profile = await profileRes.json();
      const response = await api.post('/api/auth/google', {
        credential: tokenResponse.access_token,
        profile,
      });
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Google sign-up failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 4rem)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 1.5rem',
      position: 'relative',
    }}>
      <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
        <AuthForm
          type="signup"
          onSubmit={handleSignup}
          onGoogle={handleGoogle}
          isLoading={isLoading}
          error={error}
        />
        <div style={{
          marginTop: '1.25rem',
          textAlign: 'center',
          fontFamily: 'var(--font-ui)',
          fontSize: '1rem',
          color: 'var(--text-3)',
        }}>
          Already have an account?{' '}
          <Link to="/login" className="sketch-link">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
