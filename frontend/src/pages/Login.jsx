import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../api/axios';

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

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
      const serverData = err.response?.data;
      if (serverData?.needsVerification) {
        // Redirect to verify page with email pre-filled
        navigate(`/verify-email?email=${encodeURIComponent(serverData.email)}`);
        return;
      }
      setError(serverData?.message || 'Login failed. Please check your credentials.');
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
