import { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Loader2, MailCheck, RefreshCw, CheckCircle, ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import { radius } from '../design-tokens';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resendMsg, setResendMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const inputRefs = useRef([]);
  const navigate = useNavigate();

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Countdown timer for resend cooldown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) { clearInterval(interval); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [resendCooldown]);

  const handleOtpChange = (index, value) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];

    if (value.length > 1) {
      // Handle paste — distribute across boxes
      const digits = value.replace(/\D/g, '').slice(0, 6);
      for (let i = 0; i < 6; i++) {
        newOtp[i] = digits[i] || '';
      }
      setOtp(newOtp);
      const nextFocus = Math.min(digits.length, 5);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance to next box
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/api/auth/verify-email', { email, otp: code });
      setSuccess('Email verified! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setIsResending(true);
    setResendMsg('');
    setError('');

    try {
      await api.post('/api/auth/resend-otp', { email });
      setResendMsg('A new code has been sent to your email!');
      setResendCooldown(60);
      // Clear boxes
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  // Auto-submit when all 6 digits filled
  useEffect(() => {
    if (otp.every(d => d !== '')) {
      handleSubmit();
    }
  }, [otp]);

  return (
    <div style={{
      minHeight: 'calc(100vh - 4rem)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 1.5rem',
    }}>
      <div style={{ width: '100%', maxWidth: 480, position: 'relative', zIndex: 1 }}>

        {/* Card */}
        <div
          className="card-tape"
          style={{
            width: '100%',
            background: 'var(--bg-raised)',
            border: '3px solid var(--border)',
            boxShadow: 'var(--shadow)',
            borderRadius: radius.wobblyMd,
            transform: 'rotate(-0.4deg)',
            animation: 'enter-up 0.4s cubic-bezier(0.22,1,0.36,1) forwards',
            overflow: 'visible',
          }}
        >
          <div style={{ padding: '2.5rem 2.5rem 2rem' }}>

            {/* Icon */}
            <div style={{
              width: 56, height: 56,
              background: 'var(--bg-postit)',
              border: '2px solid var(--border)',
              borderRadius: radius.wobblySm,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '1.5rem',
              boxShadow: 'var(--shadow-sm)',
              transform: 'rotate(2deg)',
            }}>
              <MailCheck style={{ width: 26, height: 26, color: 'var(--secondary)' }} strokeWidth={2.5} />
            </div>

            {/* Heading */}
            <div style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.9rem',
              color: 'var(--text-3)',
              marginBottom: '0.5rem',
            }}>
              ✉️ check your inbox
            </div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--text-1)',
              margin: '0 0 0.5rem',
              lineHeight: 1.1,
            }}>
              Verify Your Email
            </h2>
            <p style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.975rem',
              color: 'var(--text-3)',
              marginBottom: '2rem',
              lineHeight: 1.6,
            }}>
              We sent a 6-digit code to{' '}
              <strong style={{ color: 'var(--text-1)' }}>{email || 'your email'}</strong>.
              {' '}Enter it below to verify your account. <span style={{ color: 'var(--accent)', fontWeight: 600 }}>(Check your spam/junk folder!)</span>
            </p>

            {/* Success message */}
            {success && (
              <div style={{
                marginBottom: '1.5rem',
                padding: '12px 16px',
                background: 'rgba(45, 93, 161, 0.08)',
                border: '2px solid var(--secondary)',
                borderRadius: radius.wobblySm,
                fontFamily: 'var(--font-ui)',
                fontSize: '0.95rem',
                color: 'var(--secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                animation: 'enter-up 0.3s ease',
              }}>
                <CheckCircle style={{ width: 16, height: 16, flexShrink: 0 }} strokeWidth={2.5} />
                {success}
              </div>
            )}

            {/* Resend message */}
            {resendMsg && !success && (
              <div style={{
                marginBottom: '1.5rem',
                padding: '12px 16px',
                background: 'rgba(45, 93, 161, 0.08)',
                border: '2px solid var(--secondary)',
                borderRadius: radius.wobblySm,
                fontFamily: 'var(--font-ui)',
                fontSize: '0.95rem',
                color: 'var(--secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                animation: 'enter-up 0.3s ease',
              }}>
                <CheckCircle style={{ width: 16, height: 16, flexShrink: 0 }} strokeWidth={2.5} />
                {resendMsg}
              </div>
            )}

            {/* OTP Input Boxes */}
            <form onSubmit={handleSubmit}>
              <div style={{
                display: 'flex',
                gap: '0.75rem',
                justifyContent: 'center',
                marginBottom: '1.5rem',
              }}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={el => inputRefs.current[index] = el}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={digit}
                    onChange={e => handleOtpChange(index, e.target.value)}
                    onKeyDown={e => handleKeyDown(index, e)}
                    onFocus={e => e.target.select()}
                    style={{
                      width: 52,
                      height: 60,
                      textAlign: 'center',
                      fontSize: '1.75rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-1)',
                      background: 'var(--bg)',
                      border: `3px solid ${digit ? 'var(--secondary)' : 'var(--border)'}`,
                      borderRadius: radius.wobblySm,
                      outline: 'none',
                      transition: 'border-color 0.15s, transform 0.1s',
                      transform: digit ? 'scale(1.05)' : 'scale(1)',
                      cursor: 'text',
                      caretColor: 'var(--accent)',
                    }}
                    onFocusCapture={e => {
                      e.target.style.borderColor = 'var(--accent)';
                      e.target.style.boxShadow = '0 0 0 3px rgba(230,57,70,0.15)';
                    }}
                    onBlurCapture={e => {
                      e.target.style.borderColor = digit ? 'var(--secondary)' : 'var(--border)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                ))}
              </div>

              {/* Error */}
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
                  marginBottom: '1rem',
                  animation: 'enter-up 0.3s ease',
                }}>
                  <span style={{ fontWeight: 700 }}>!</span> {error}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading || otp.join('').length !== 6}
                className="btn-primary"
                style={{
                  width: '100%',
                  opacity: (isLoading || otp.join('').length !== 6) ? 0.6 : 1,
                  cursor: (isLoading || otp.join('').length !== 6) ? 'not-allowed' : 'pointer',
                  borderRadius: radius.wobblySm,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {isLoading && <Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />}
                {isLoading ? 'Verifying...' : 'Verify Email'}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div style={{
            padding: '1.25rem 2.5rem 2rem',
            borderTop: '2px dashed var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}>
            <button
              onClick={handleResend}
              disabled={isResending || resendCooldown > 0}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--font-ui)',
                fontSize: '0.9rem',
                color: (isResending || resendCooldown > 0) ? 'var(--text-3)' : 'var(--secondary)',
                background: 'none',
                border: 'none',
                cursor: (isResending || resendCooldown > 0) ? 'not-allowed' : 'pointer',
                padding: 0,
                transition: 'color 0.15s',
              }}
            >
              <RefreshCw
                style={{
                  width: 14, height: 14,
                  animation: isResending ? 'spin 1s linear infinite' : 'none',
                }}
              />
              {resendCooldown > 0
                ? `Resend in ${resendCooldown}s`
                : isResending
                ? 'Sending...'
                : 'Resend code'}
            </button>

            <Link
              to="/signup"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontFamily: 'var(--font-ui)',
                fontSize: '0.9rem',
                color: 'var(--text-3)',
                textDecoration: 'none',
              }}
            >
              <ArrowLeft style={{ width: 14, height: 14 }} />
              Wrong email?
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
