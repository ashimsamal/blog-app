// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Already logged in — redirect straight to blog
  if (user) {
    navigate('/blog');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Please enter a username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    // Simulate a brief async round-trip for UX realism
    setTimeout(() => {
      const result = login(username, password);
      if (result.success) {
        navigate('/blog');
      } else {
        setError(result.error);
        setLoading(false);
      }
    }, 400);
  };

  return (
    <main className="page-wrapper login-page">
      <div className="login-card">
        {/* Header */}
        <div className="login-card__header">
          <div className="login-card__icon">✍️</div>
          <h1 className="login-card__title">Welcome Back</h1>
          <p className="login-card__subtitle">
            Sign in to join the conversation and leave comments.
          </p>
        </div>

        {/* Demo hint */}
        <div className="login-hint">
          <span className="login-hint__icon">💡</span>
          <span>Use any username with password <strong>blog123</strong></span>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="login-form__group">
            <label className="login-form__label" htmlFor="username">
              Username
            </label>
            <div className="login-form__input-wrap">
              <span className="login-form__input-icon">👤</span>
              <input
                id="username"
                type="text"
                className="login-form__input"
                placeholder="e.g. janedoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                autoFocus
              />
            </div>
          </div>

          {/* Password */}
          <div className="login-form__group">
            <label className="login-form__label" htmlFor="password">
              Password
            </label>
            <div className="login-form__input-wrap">
              <span className="login-form__input-icon">🔒</span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="login-form__input login-form__input--pw"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-form__pw-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="login-form__error" role="alert">
              ⚠️ {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="login-form__submit"
            disabled={loading}
          >
            {loading ? '⏳ Signing in…' : '🚀 Sign In'}
          </button>
        </form>

        {/* Footer link */}
        <p className="login-card__footer">
          Just browsing?{' '}
          <Link to="/blog" className="login-card__footer-link">
            Explore the blog →
          </Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
