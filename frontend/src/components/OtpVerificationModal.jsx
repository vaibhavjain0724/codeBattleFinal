import { useState, useRef, useEffect } from 'react';
import { Loader2, RefreshCw, Mail, CheckCircle } from 'lucide-react';
import { radius } from '../design-tokens';

/**
 * OtpVerificationModal
 * Props:
 *   email        – the address the OTP was sent to
 *   onVerify     – async fn(otp: string) → called when user submits
 *   onResend     – async fn() → called when user clicks Resend
 *   isVerifying  – bool, shows spinner on verify button
 *   error        – string | null
 *   onClose      – fn() to go back
 */
export default function OtpVerificationModal({
  email, onVerify, onResend, isVerifying, error, onClose
}) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [resendCooldown, setResendCooldown] = useState(60);
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const inputRefs = useRef([]);

  // Start 60-second resend countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleDigitChange = (index, value) => {
    // Strip non-digits and handle paste
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length > 1) {
      // Handle paste of full OTP
      const newDigits = [...digits];
      for (let i = 0; i < 6 && i < cleaned.length; i++) {
        newDigits[i] = cleaned[i];
      }
      setDigits(newDigits);
      inputRefs.current[Math.min(cleaned.length, 5)]?.focus();
      if (cleaned.length >= 6) {
        onVerify(newDigits.join(''));
      }
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = cleaned;
    setDigits(newDigits);

    // Auto-advance
    if (cleaned && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all filled
    if (cleaned && index === 5) {
      const code = [...newDigits.slice(0, 5), cleaned].join('');
      if (code.length === 6) onVerify(code);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter') {
      const code = digits.join('');
      if (code.length === 6) onVerify(code);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setResendSuccess(false);
    try {
      await onResend();
      setResendCooldown(60);
      setResendSuccess(true);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      setTimeout(() => setResendSuccess(false), 3000);
    } finally {
      setResending(false);
    }
  };

  const code = digits.join('');

  return (
    <div style={{
      width: '100%',
      maxWidth: 440,
      margin: '0 auto',
      background: 'var(--bg-raised)',
      border: '3px solid var(--border)',
      boxShadow: 'var(--shadow)',
      position: 'relative',
      borderRadius: radius.wobblyMd,
      transform: 'rotate(-0.5deg)',
      animation: 'enter-up 0.4s cubic-bezier(0.22,1,0.36,1) forwards',
    }}>
      <div style={{ padding: '2.5rem 2.5rem 1.5rem' }}>
        {/* Icon */}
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
          <Mail style={{ width: 24, height: 24, color: 'var(--secondary)' }} strokeWidth={2.5} />
        </div>

        <div style={{
          fontFamily: 'var(--font-ui)', fontSize: '0.9rem',
          color: 'var(--text-3)', marginBottom: '0.5rem',
        }}>
          ✏️ check your inbox
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: '2.2rem',
          fontWeight: 700, color: 'var(--text-1)', marginBottom: '0.4rem', lineHeight: 1.1,
        }}>
          Verify Email
        </h3>

        <p style={{
          fontFamily: 'var(--font-ui)', fontSize: '1rem', color: 'var(--text-3)',
        }}>
          We sent a 6-digit code to{' '}
          <span style={{ color: 'var(--text-1)', fontWeight: 600 }}>{email}</span>
        </p>
      </div>

      <div style={{ padding: '0 2.5rem 2.5rem' }}>
        {/* OTP Input Boxes */}
        <div style={{
          display: 'flex', gap: '0.5rem', justifyContent: 'center',
          marginBottom: '1.5rem',
        }}>
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={el => inputRefs.current[i] = el}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digit}
              onChange={e => handleDigitChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              style={{
                width: 48,
                height: 56,
                textAlign: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                background: 'var(--bg)',
                border: `2px solid ${digit ? 'var(--secondary)' : 'var(--border)'}`,
                borderRadius: radius.wobblySm,
                color: 'var(--text-1)',
                outline: 'none',
                transition: 'border-color 0.15s, box-shadow 0.15s',
                boxShadow: digit ? '0 0 0 3px rgba(45,93,161,0.12)' : 'none',
                caretColor: 'transparent',
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--secondary)';
                e.target.style.boxShadow = '0 0 0 3px rgba(45,93,161,0.15)';
              }}
              onBlur={e => {
                if (!digit) {
                  e.target.style.borderColor = 'var(--border)';
                  e.target.style.boxShadow = 'none';
                }
              }}
            />
          ))}
        </div>

        {/* Error */}
        {error && (
          <div style={{
            fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--accent)',
            background: 'rgba(255, 77, 77, 0.08)', border: '2px solid var(--accent)',
            padding: '10px 14px', borderRadius: radius.wobblySm,
            display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1rem',
            animation: 'enter-up 0.3s ease',
          }}>
            <span style={{ fontWeight: 700 }}>!</span> {error}
          </div>
        )}

        {/* Resend success */}
        {resendSuccess && (
          <div style={{
            fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'var(--secondary)',
            background: 'rgba(45, 93, 161, 0.08)', border: '2px solid var(--secondary)',
            padding: '10px 14px', borderRadius: radius.wobblySm,
            display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1rem',
            animation: 'enter-up 0.3s ease',
          }}>
            <CheckCircle style={{ width: 16, height: 16 }} strokeWidth={2.5} />
            New code sent!
          </div>
        )}

        {/* Verify button */}
        <button
          type="button"
          disabled={isVerifying || code.length !== 6}
          onClick={() => onVerify(code)}
          className="btn-primary"
          style={{
            width: '100%', marginBottom: '1rem',
            opacity: (isVerifying || code.length !== 6) ? 0.6 : 1,
            cursor: (isVerifying || code.length !== 6) ? 'not-allowed' : 'pointer',
            borderRadius: radius.wobblySm,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          {isVerifying && <Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} />}
          {isVerifying ? 'Verifying...' : 'Verify & Create Account'}
        </button>

        {/* Resend row */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          fontFamily: 'var(--font-ui)', fontSize: '0.9rem',
        }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-3)', fontFamily: 'var(--font-ui)', fontSize: '0.9rem',
              padding: 0, textDecoration: 'underline',
            }}
          >
            ← Go back
          </button>

          {resendCooldown > 0 ? (
            <span style={{ color: 'var(--text-3)' }}>
              Resend in <strong style={{ color: 'var(--text-2)' }}>{resendCooldown}s</strong>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              style={{
                background: 'none', border: 'none', cursor: resending ? 'not-allowed' : 'pointer',
                color: 'var(--secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.9rem',
                fontWeight: 600, padding: 0, display: 'flex', alignItems: 'center', gap: 4,
              }}
            >
              {resending
                ? <Loader2 style={{ width: 14, height: 14, animation: 'spin 1s linear infinite' }} />
                : <RefreshCw style={{ width: 14, height: 14 }} />}
              {resending ? 'Sending...' : 'Resend Code'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
