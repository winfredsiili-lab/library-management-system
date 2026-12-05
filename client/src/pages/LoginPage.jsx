
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ErrorMessage } from '../components/Feedback';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);

    try {
      await login(email, password);
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      setError(
        err.status === 429
          ? 'Too many attempts. Please wait a minute and try again.'
          : err.message
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="form narrow auth-form" onSubmit={onSubmit}>
        <div className="auth-heading">
          <span className="section-label">WELCOME BACK</span>
          <h1>Log in to your account</h1>
          <p className="muted">
            Continue discovering, reading and learning with your community.
          </p>
        </div>

        <label>
          Email address
          <input
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label>
          Password
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <ErrorMessage message={error} />

        <button className="btn auth-submit" type="submit" disabled={busy}>
          {busy ? 'Logging in...' : 'Log in'}
        </button>

        <p className="muted auth-footer">
          New to the library? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
