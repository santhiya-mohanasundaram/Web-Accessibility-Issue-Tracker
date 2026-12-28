import { Accessibility, ShieldCheck, CheckSquare, BarChart3 } from 'lucide-react';

export function AuthLayout({ children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-hero" aria-label="Platform Overview">
        <div className="auth-hero-brand">
          <div className="sidebar-brand-icon">
            <Accessibility size={20} />
          </div>
          <span>Web-Accessibility-Issue-Tracker</span>
        </div>

        <div className="auth-hero-body">
          <div className="auth-hero-tag">WCAG 2.1 / 2.2 Compliance Workspace</div>
          <h1>Build inclusive web experiences without blind spots.</h1>
          <p>
            Run structured manual audits, track severity-classified issues, collaborate across roles,
            and verify every fix locally right in your browser.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <CheckSquare size={16} />
              </div>
              <div>
                <strong>8-Category Manual Checklist</strong> — Evaluate images, contrast, forms,
                keyboard navigation, headings, links, screen readers, and landmarks.
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <ShieldCheck size={16} />
              </div>
              <div>
                <strong>Role-Based Workflows</strong> — Tailored navigation for Admin, Project
                Owner, Developer, and Accessibility Auditor.
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <BarChart3 size={16} />
              </div>
              <div>
                <strong>Interactive Reports & CSV Export</strong> — Monitor accessibility scores,
                severity trends, and monthly audit progress.
              </div>
            </div>
          </div>
        </div>

        <div className="auth-hero-footer">
          100% Frontend Demo &bull; Powered by React, Vite &amp; Browser LocalStorage
        </div>
      </aside>

      <main className="auth-panel">{children}</main>
    </div>
  );
}
