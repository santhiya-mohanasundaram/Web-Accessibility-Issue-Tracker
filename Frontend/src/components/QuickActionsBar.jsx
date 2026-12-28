import { Link } from 'react-router-dom';
import { FolderPlus, Globe, ClipboardCheck, Bug, BarChart3 } from 'lucide-react';

const QUICK_ACTIONS = [
  { label: 'New Project', to: '/projects', icon: FolderPlus },
  { label: 'Add Website', to: '/websites/new', icon: Globe },
  { label: 'Start Audit', to: '/audits', icon: ClipboardCheck },
  { label: 'Log Issue', to: '/issues', icon: Bug },
  { label: 'View Reports', to: '/reports', icon: BarChart3 },
];

export function QuickActionsBar() {
  return (
    <div className="card" style={{ marginBottom: 20 }} aria-label="Quick workspace actions">
      <div className="card-body" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--color-text-muted)', marginRight: 6 }}>
          Quick Actions:
        </span>
        {QUICK_ACTIONS.map(({ label, to, icon: Icon }) => (
          <Link key={to} to={to} className="btn btn-secondary btn-sm">
            <Icon size={14} /> {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
