import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const DEMO_ACCOUNTS = [
  { role: 'Admin', email: 'admin@a11ytracker.demo', password: 'Password@123' },
  { role: 'Project Owner', email: 'owner@a11ytracker.demo', password: 'Password@123' },
  { role: 'Developer', email: 'dev@a11ytracker.demo', password: 'Password@123' },
  { role: 'Auditor', email: 'auditor@a11ytracker.demo', password: 'Password@123' },
];

export function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const validate = () => {
    const next = {};
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    const result = login(email, password);
    if (!result.success) {
      setFormError(result.error);
      return;
    }

    showToast(`Welcome back, ${result.user.name}!`, 'success');
    navigate('/dashboard');
  };

  const handleDemoFill = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setErrors({});
    setFormError('');
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2>Sign in to your workspace</h2>
        <p className="subtitle">Use your LocalStorage demo account to continue.</p>

        {formError && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="login-email" className="form-label">
              Email Address <span className="required">*</span>
            </label>
            <div className="input-with-icon">
              <span className="icon-left">
                <Mail size={16} />
              </span>
              <input
                id="login-email"
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
                autoComplete="email"
              />
            </div>
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-label">
              Password <span className="required">*</span>
            </label>
            <div className="input-with-icon">
              <span className="icon-left">
                <Lock size={16} />
              </span>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: '' }));
                }}
                autoComplete="current-password"
                style={{ paddingRight: 38 }}
              />
              <button
                type="button"
                className="icon-right-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 8 }}>
            <LogIn size={16} />
            Sign In
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13.5, color: 'var(--color-text-muted)' }}>
          Don&apos;t have an account?{' '}
          <Link to="/register" style={{ fontWeight: 600 }}>
            Create one
          </Link>
        </p>

        <div className="demo-accounts">
          <div className="demo-accounts-title">Quick Fill Demo Accounts (Password@123)</div>
          <div className="demo-account-grid">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                className="demo-account-btn"
                onClick={() => handleDemoFill(acc)}
              >
                <strong>{acc.role}</strong>
                <span>{acc.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
