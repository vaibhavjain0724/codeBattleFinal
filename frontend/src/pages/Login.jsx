import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../api/axios';

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // ── Email / Password login ────────────────────────────────────────────────
  const handleLogin = async (data) => {
    setIsLoading(true);
    setError('');
    try {
      const response = await api.post('/api/auth/login', {
        email: data.email,
        password: data.password,
      });
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  // ── Google OAuth login ────────────────────────────────────────────────────
  // @react-oauth/google (implicit flow) gives us an access_token, not an ID token.
  // We send it to our backend which exchanges / validates it.
  const handleGoogle = async (tokenResponse) => {
    setError('');
    setIsLoading(true);
    try {
      // Fetch the user's profile using the access token to get a verified email
      const profileRes = await fetch(
        `https://www.googleapis.com/oauth2/v3/userinfo`,
        { headers: { Authorization: `Bearer ${tokenResponse.access_token}` } }
      );
      const profile = await profileRes.json();

      // Send the raw access token + profile to backend for verification
      const response = await api.post('/api/auth/google', {
        credential: tokenResponse.access_token,
        profile,             // backend uses profile.sub (Google ID) + profile.email
      });
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Google sign-in failed. Please try again.');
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
          type="login"
          onSubmit={handleLogin}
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
          No account?{' '}
          <Link to="/signup" className="sketch-link">
            Sign up for free
          </Link>
        </div>
      </div>
    </div>
  );
}
