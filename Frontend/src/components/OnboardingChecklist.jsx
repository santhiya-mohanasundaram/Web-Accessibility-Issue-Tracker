import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';

export function OnboardingChecklist({ steps = [] }) {
  const completedCount = steps.filter((s) => s.done).length;
  const pct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="card-header">
        <div>
          <h3>Getting Started Checklist</h3>
          <p>{completedCount} of {steps.length} steps completed ({pct}%)</p>
        </div>
      </div>
      <div className="card-body">
        <div className="progress-track" style={{ marginBottom: 14 }}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {steps.map((step) => (
            <Link
              key={step.num}
              to={step.to}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 8,
                background: step.done ? 'var(--color-success-bg)' : 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <span className="onboarding-step-num" style={step.done ? { background: 'var(--color-success)' } : undefined}>
                {step.done ? <Check size={14} /> : step.num}
              </span>
              <span style={{ flex: 1, fontWeight: 600 }}>{step.title}</span>
              <ArrowRight size={15} color="#64748B" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
