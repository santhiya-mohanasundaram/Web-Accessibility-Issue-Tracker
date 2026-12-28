export function evaluatePasswordStrength(password = '') {
  if (!password) return { score: 0, label: '', color: '#CBD5E1' };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: 'Weak', color: '#DC2626' };
  if (score === 2) return { score: 2, label: 'Fair', color: '#D97706' };
  if (score === 3) return { score: 3, label: 'Good', color: '#38BDF8' };
  return { score: 4, label: 'Strong', color: '#059669' };
}

export function PasswordStrengthMeter({ password }) {
  if (!password) return null;
  const { score, label, color } = evaluatePasswordStrength(password);
  const widthPct = (score / 4) * 100;

  return (
    <div style={{ marginTop: 6 }} aria-live="polite">
      <div className="progress-track" style={{ height: 6 }}>
        <div
          style={{
            height: '100%',
            width: `${widthPct}%`,
            backgroundColor: color,
            borderRadius: 9999,
            transition: 'width 200ms ease',
          }}
        />
      </div>
      <span style={{ fontSize: 11.5, color, fontWeight: 600, display: 'inline-block', marginTop: 3 }}>
        Password strength: {label}
      </span>
    </div>
  );
}
