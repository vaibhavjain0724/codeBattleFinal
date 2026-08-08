import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import OtpVerificationModal from '../components/OtpVerificationModal';
import api from '../api/axios';


export default function Signup() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Step: 'form' | 'otp'
  const [step, setStep] = useState('form');
  const [pendingData, setPendingData] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpError, setOtpError] = useState('');

  // ── Step 1: User submits form → send OTP ──────────────────────────────────
  const handleSignup = async (data) => {
    setIsLoading(true);
    setError('');
    try {
      await api.post('/api/auth/send-otp', {
        username: data.username,
        email: data.email,
        password: data.password,
      });
      setPendingData(data);
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send verification code. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // ── Step 2: User enters OTP → verify and create account ──────────────────
  const handleVerify = async (otp) => {
    if (!pendingData) return;
    setIsVerifying(true);
    setOtpError('');
    try {
      const response = await api.post('/api/auth/verify-otp', {
        email: pendingData.email,
        otp,
        username: pendingData.username,
        password: pendingData.password,
      });
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setOtpError(err.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  // ── Resend OTP ────────────────────────────────────────────────────────────
  const handleResend = async () => {
    if (!pendingData) return;
    await api.post('/api/auth/resend-otp', {
      username: pendingData.username,
      email: pendingData.email,
      password: pendingData.password,
    });
  };

  // ── Google Sign-Up (no OTP needed — Google verifies email) ────────────────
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
        {step === 'form' ? (
          <>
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
          </>
        ) : (
          <OtpVerificationModal
            email={pendingData?.email || ''}
            onVerify={handleVerify}
            onResend={handleResend}
            isVerifying={isVerifying}
            error={otpError}
            onClose={() => {
              setStep('form');
              setOtpError('');
            }}
          />
        )}
      </div>
    </div>
  );
}
