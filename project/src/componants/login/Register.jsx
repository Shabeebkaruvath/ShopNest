import React, { useState } from 'react';
import { auth, db } from '../../firebase/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

const s = `
  @import url('https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

  :root {
    --md-sys-color-bg: #F6F5F9;
    --md-sys-color-surface: rgba(255, 255, 255, 0.92);
    --md-sys-color-surface-container: #EFEFF6;
    --md-sys-color-on-surface: #1B1B1F;
    --md-sys-color-on-surface-variant: #46464F;
    --md-sys-color-primary: #495D92;
    --md-sys-color-on-primary: #FFFFFF;
    --md-sys-color-secondary-container: #E0E0F9;
    --md-sys-color-on-secondary-container: #171A2E;
    --md-sys-color-error-container: #FFDAD6;
    --md-sys-color-on-error-container: #410002;
    --md-sys-color-outline-variant: rgba(70, 70, 79, 0.12);
    --md-elevation-card: 0 8px 32px -6px rgba(27, 27, 31, 0.08),
                         0 2px 8px -2px rgba(27, 27, 31, 0.04);
  }

  [data-theme="dark"] {
    --md-sys-color-bg: #121216;
    --md-sys-color-surface: rgba(27, 27, 33, 0.9);
    --md-sys-color-surface-container: #24242C;
    --md-sys-color-on-surface: #E4E1E9;
    --md-sys-color-on-surface-variant: #C7C5D0;
    --md-sys-color-primary: #B4C5FF;
    --md-sys-color-on-primary: #142B5E;
    --md-sys-color-secondary-container: #3F445C;
    --md-sys-color-on-secondary-container: #E0E0F9;
    --md-sys-color-error-container: #93000A;
    --md-sys-color-on-error-container: #FFDAD6;
    --md-sys-color-outline-variant: rgba(199, 197, 208, 0.14);
    --md-elevation-card: 0 12px 36px -8px rgba(0, 0, 0, 0.45);
  }

  .auth-root {
    min-height: 100vh;
    background: var(--md-sys-color-bg);
    font-family: 'Google Sans Flex', 'Plus Jakarta Sans', -apple-system, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px 20px;
    color: var(--md-sys-color-on-surface);
  }

  .auth-card {
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 32px;
    width: 100%;
    max-width: 400px;
    padding: 36px 28px 28px;
    box-shadow: var(--md-elevation-card);
  }

  .auth-badge {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--md-sys-color-on-secondary-container);
    background: var(--md-sys-color-secondary-container);
    padding: 6px 14px;
    border-radius: 9999px;
    margin-bottom: 16px;
  }

  .auth-badge-accent {
    color: var(--md-sys-color-primary);
    font-weight: 500;
  }

  .auth-title {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -0.03em;
    color: var(--md-sys-color-on-surface);
    margin: 0 0 6px;
  }

  .auth-sub {
    font-size: 14px;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 26px;
  }

  .auth-label {
    display: block;
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 8px 8px;
  }

  .auth-field {
    position: relative;
    margin-bottom: 16px;
  }

  .auth-input {
    width: 100%;
    font-family: inherit;
    font-size: 14.5px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface);
    background: var(--md-sys-color-surface-container);
    border: 1.5px solid transparent;
    border-radius: 9999px;
    padding: 13px 48px 13px 18px;
    outline: none;
    transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    box-sizing: border-box;
  }

  .auth-input::placeholder {
    color: var(--md-sys-color-on-surface-variant);
    opacity: 0.65;
  }

  .auth-input:focus {
    background: var(--md-sys-color-surface);
    border-color: var(--md-sys-color-primary);
    box-shadow: 0 0 0 3px rgba(73, 93, 146, 0.14);
  }

  .auth-eye {
    position: absolute;
    right: 6px;
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 36px;
    border-radius: 9999px;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--md-sys-color-on-surface-variant);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .auth-eye:hover {
    background: rgba(128, 128, 144, 0.12);
    color: var(--md-sys-color-on-surface);
  }

  .auth-error {
    font-size: 13px;
    font-weight: 500;
    color: var(--md-sys-color-on-error-container);
    background: var(--md-sys-color-error-container);
    border-radius: 16px;
    padding: 12px 16px;
    margin-bottom: 18px;
  }

  .auth-submit {
    width: 100%;
    padding: 14px 20px;
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    border: none;
    border-radius: 9999px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.01em;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin: 8px 0 22px;
    transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.2s ease,
                opacity 0.2s ease;
  }

  .auth-submit:hover:not(:disabled) {
    filter: brightness(1.06);
  }

  .auth-submit:active:not(:disabled) {
    transform: scale(0.97);
  }

  .auth-submit:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .auth-footer {
    font-size: 13.5px;
    color: var(--md-sys-color-on-surface-variant);
    text-align: center;
    margin: 0;
  }

  .auth-footer a {
    color: var(--md-sys-color-primary);
    font-weight: 600;
    text-decoration: none;
  }

  .auth-footer a:hover {
    text-decoration: underline;
  }

  @media (max-width: 640px) {
    .auth-root {
      padding: 24px 16px;
    }
    .auth-card {
      padding: 32px 22px 24px;
    }
  }
`;

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, 'users', user.uid), {
        email: form.email,
        createdAt: new Date().toISOString(),
        userId: user.uid,
      });
      navigate('/');
    } catch (err) {
      const map = {
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/invalid-email': 'Invalid email address.',
        'auth/weak-password': 'Password is too weak.',
      };
      setError(map[err.code] || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{s}</style>
      <div className="auth-root">
        <div className="auth-card">
          <div className="auth-badge">
            Shop<span className="auth-badge-accent">Nest</span>
          </div>
          <h1 className="auth-title">Create account</h1>
          <p className="auth-sub">Join ShopNest today</p>

          <form onSubmit={submit}>
            {error && <div className="auth-error">{error}</div>}

            <label className="auth-label">Email</label>
            <div className="auth-field">
              <input
                name="email"
                type="email"
                className="auth-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handle}
                required
                disabled={loading}
              />
            </div>

            <label className="auth-label">Password</label>
            <div className="auth-field">
              <input
                name="password"
                type={showPw ? 'text' : 'password'}
                className="auth-input"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handle}
                required
                disabled={loading}
              />
              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowPw((p) => !p)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            <label className="auth-label">Confirm password</label>
            <div className="auth-field">
              <input
                name="confirm"
                type={showPw ? 'text' : 'password'}
                className="auth-input"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={handle}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? (
                'Creating account…'
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight size={17} strokeWidth={2.3} />
                </>
              )}
            </button>
          </form>

          <p className="auth-footer">
            Have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </>
  );
}