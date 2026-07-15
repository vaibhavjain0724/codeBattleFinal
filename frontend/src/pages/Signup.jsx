import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../api/axios';
import { CheckCircle } from 'lucide-react';
import { radius } from '../design-tokens';

export default function Signup() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (data) => {
    setIsLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      const response = await api.post('/api/auth/signup', {
        username: data.username,
        email: data.email,
        password: data.password,
      });
      // Store token and redirect to dashboard
      localStorage.setItem('token', response.data.token);
      setSuccessMsg('Account created! Redirecting to dashboard...');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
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
        {successMsg && (
          <div style={{
            marginBottom: '1.5rem',
            padding: '12px 16px',
            background: 'rgba(45, 93, 161, 0.08)',
            border: '2px solid var(--secondary)',
            borderRadius: radius.wobblySm,
            fontFamily: 'var(--font-ui)',
            fontSize: '1rem',
            color: 'var(--secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            animation: 'enter-up 0.4s ease',
            transform: 'rotate(-0.5deg)',
          }}>
            <CheckCircle style={{ width: 16, height: 16 }} strokeWidth={2.5} />
            {successMsg}
          </div>
        )}
        <AuthForm
          type="signup"
          onSubmit={handleSignup}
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
