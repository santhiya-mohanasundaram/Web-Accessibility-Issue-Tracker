import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, AlertCircle } from 'lucide-react';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ROLE_LIST, ROLE_DESCRIPTIONS, ROLES } from '../data/roles';

export function RegisterPage() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: ROLES.AUDITOR,
    jobTitle: '',
    department: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Full name must be at least 2 characters.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.role) next.role = 'Please select a role.';
    if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    const result = register(form);
    if (!result.success) {
      setFormError(result.error);
      return;
    }

    showToast(`Account created as ${result.user.role}!`, 'success');
    navigate('/dashboard');
  };

  return (
    <AuthLayout>
      <div className="auth-card" style={{ maxWidth: 480 }}>
        <h2>Create your account</h2>
        <p className="subtitle">Register locally in your browser with role-based access.</p>

        {formError && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="reg-name" className="form-label">
              Full Name <span className="required">*</span>
            </label>
            <div className="input-with-icon">
              <span className="icon-left">
                <User size={16} />
              </span>
              <input
                id="reg-name"
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="e.g. Alex Morgan"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </div>
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-email" className="form-label">
              Email Address <span className="required">*</span>
            </label>
            <div className="input-with-icon">
              <span className="icon-left">
                <Mail size={16} />
              </span>
              <input
                id="reg-email"
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="alex@example.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </div>
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reg-role" className="form-label">
              Role <span className="required">*</span>
            </label>
            <select
              id="reg-role"
              className={`form-select ${errors.role ? 'error' : ''}`}
              value={form.role}
              onChange={(e) => updateField('role', e.target.value)}
            >
              {ROLE_LIST.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <span className="form-hint">{ROLE_DESCRIPTIONS[form.role]}</span>
            {errors.role && <span className="form-error">{errors.role}</span>}
          </div>

          <div className="form-grid" style={{ marginBottom: 14 }}>
            <div className="form-group">
              <label htmlFor="reg-title" className="form-label">Job Title</label>
              <input
                id="reg-title"
                type="text"
                className="form-input"
                placeholder="e.g. QA Engineer"
                value={form.jobTitle}
                onChange={(e) => updateField('jobTitle', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="reg-dept" className="form-label">Department</label>
              <input
                id="reg-dept"
                type="text"
                className="form-input"
                placeholder="e.g. Engineering"
                value={form.department}
                onChange={(e) => updateField('department', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid" style={{ marginBottom: 16 }}>
            <div className="form-group">
              <label htmlFor="reg-password" className="form-label">
                Password <span className="required">*</span>
              </label>
              <div className="input-with-icon">
                <span className="icon-left">
                  <Lock size={16} />
                </span>
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Min 6 chars"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  style={{ paddingRight: 36 }}
                />
                <button
                  type="button"
                  className="icon-right-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm" className="form-label">
                Confirm Password <span className="required">*</span>
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
              />
              {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            <UserPlus size={16} />
            Create Account
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13.5, color: 'var(--color-text-muted)' }}>
          Already registered?{' '}
          <Link to="/login" style={{ fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
