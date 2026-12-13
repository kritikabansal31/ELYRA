// Login â€” the original sign-in / create-account page (makeup.html).
// Uses the same localStorage keys: elyra_account_<email>,
// elyra_user (and elyra_user_name for the old navbar chip).

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Login() {
  const [tab, setTab] = useState('login');
  const { user, signIn } = useUser();
  const navigate = useNavigate();

  // If already logged in, go home (original redirected to abc.html)
  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  // â”€â”€ login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // â”€â”€ signup form state
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  function handleLogin(e) {
    e.preventDefault();
    if (!loginEmail || !loginPassword) { alert('Please fill in all fields.'); return; }

    const stored = localStorage.getItem('elyra_account_' + loginEmail);
    let displayName;
    if (stored) {
      const account = JSON.parse(stored);
      if (account.password !== loginPassword) {
        alert('Incorrect password. Please try again.');
        return;
      }
      displayName = account.first;
    } else {
      displayName = loginEmail.split('@')[0];
    }

    signIn(displayName, loginEmail);
    navigate('/');
  }

  function handleSignup(e) {
    e.preventDefault();
    if (!first || !last || !signupEmail || !password) { alert('Please fill in all required fields.'); return; }
    if (password.length < 8) { alert('Password must be at least 8 characters.'); return; }
    if (password !== confirm) { alert('Passwords do not match.'); return; }

    localStorage.setItem('elyra_account_' + signupEmail, JSON.stringify({
      first, last, email: signupEmail, phone, password,
    }));

    signIn(first, signupEmail);
    navigate('/');
  }

  return (
    <div className="auth-body">
      {/* Left: decorative image (background set in CSS) */}
      <div className="auth-image" aria-hidden="true">
        <span className="auth-image__brand">ELYRA</span>
        <span className="auth-image__tagline">The Drape â€” New Season</span>
      </div>

      {/* Right: auth form */}
      <div className="auth-panel">
        <div className="auth-panel__inner">

          <Link to="/" className="auth-back">â† Back to home</Link>

          <h1 className="auth-heading">Welcome back.</h1>
          <p className="auth-sub">Sign in to your ELYRA account or create a new one.</p>

          <div className="auth-tabs">
            <button className={'auth-tab' + (tab === 'login' ? ' active' : '')} onClick={() => setTab('login')}>Sign In</button>
            <button className={'auth-tab' + (tab === 'signup' ? ' active' : '')} onClick={() => setTab('signup')}>Create Account</button>
          </div>

          {tab === 'login' && (
            <form className="auth-form active" onSubmit={handleLogin} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="loginEmail">Email address</label>
                <input className="form-input" type="email" id="loginEmail" placeholder="you@example.com" required
                  autoComplete="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="loginPassword">Password</label>
                <input className="form-input" type="password" id="loginPassword" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" required
                  autoComplete="current-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
              </div>

              <div className="form-row-inline">
                <label className="form-check">
                  <input type="checkbox" id="rememberMe" /> Remember me
                </label>
                <a href="#" className="form-forgot">Forgot password?</a>
              </div>

              <button className="btn-primary" type="submit">Sign In</button>

              <div className="auth-divider">or continue with</div>

              <button type="button" className="btn-social">
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z"/><path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987z"/><path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21z"/><path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067z"/></svg>
                Continue with Google
              </button>
            </form>
          )}

          {tab === 'signup' && (
            <form className="auth-form active" onSubmit={handleSignup} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="signupFirst">First name</label>
                  <input className="form-input" type="text" id="signupFirst" placeholder="Ananya" required
                    autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="signupLast">Last name</label>
                  <input className="form-input" type="text" id="signupLast" placeholder="Sharma" required
                    autoComplete="family-name" value={last} onChange={(e) => setLast(e.target.value)} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signupEmail">Email address</label>
                <input className="form-input" type="email" id="signupEmail" placeholder="you@example.com" required
                  autoComplete="email" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signupPhone">Phone number</label>
                <input className="form-input" type="tel" id="signupPhone" placeholder="+91 98765 43210"
                  autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signupPassword">Create password</label>
                <input className="form-input" type="password" id="signupPassword" placeholder="Min. 8 characters" required
                  autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="signupConfirm">Confirm password</label>
                <input className="form-input" type="password" id="signupConfirm" placeholder="Re-enter password" required
                  autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              </div>

              <button className="btn-primary" type="submit">Create Account</button>

              <p className="auth-agreement">
                By creating an account you agree to our
                <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
              </p>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}

