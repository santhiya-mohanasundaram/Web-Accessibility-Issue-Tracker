import { useState } from 'react';
import { RotateCcw, Database, ShieldCheck } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { storageService } from '../services/storageService';
import { ConfirmDialog } from '../components/ConfirmDialog';

export function SettingsPage() {
  const { data, resetDemoData } = useAppData();
  const { user, isNewAccount, syncSessionAfterReset } = useAuth();
  const { showToast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const storageStats = storageService.getStorageStats(user?.id);

  const handleReset = () => {
    const fresh = resetDemoData();
    syncSessionAfterReset(fresh);
    showToast('Demo data has been reset to defaults.', 'success');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Settings &amp; Demo Data</h2>
          <p>Inspect browser LocalStorage usage and restore default demonstration records.</p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="stat-icon purple" style={{ width: 36, height: 36 }}>
                <Database size={18} />
              </div>
              <div>
                <h3>LocalStorage Status</h3>
                <p>100% local browser persistence</p>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="info-kv">
              <span>Demo User Accounts</span>
              <strong>{data.users.length}</strong>
            </div>
            <div className="info-kv">
              <span>Projects</span>
              <strong>{data.projects.length}</strong>
            </div>
            <div className="info-kv">
              <span>Registered Websites</span>
              <strong>{data.websites.length}</strong>
            </div>
            <div className="info-kv">
              <span>Manual Audits</span>
              <strong>{data.audits.length}</strong>
            </div>
            <div className="info-kv">
              <span>Accessibility Issues</span>
              <strong>{data.issues.length}</strong>
            </div>
            <div className="info-kv">
              <span>Verification Records</span>
              <strong>{data.verifications.length}</strong>
            </div>
            <div className="info-kv">
              <span>Workspace Type</span>
              <strong>{isNewAccount ? 'Private User Workspace' : 'Demo Workspace'}</strong>
            </div>
            <div className="info-kv">
              <span>LocalStorage Key</span>
              <strong style={{ fontSize: 11.5 }}>{storageStats.workspaceKey}</strong>
            </div>
            <div className="info-kv">
              <span>Estimated Storage Used</span>
              <strong>{storageStats.kb} KB</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="stat-icon green" style={{ width: 36, height: 36 }}>
                <ShieldCheck size={18} />
              </div>
              <div>
                <h3>Reset Demo Data</h3>
                <p>Restore original seed data anytime</p>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="alert alert-warning">
              <span>
                Resetting will replace any custom projects, websites, audits, checklist updates,
                issues, comments, and registered accounts stored in LocalStorage with the default
                seed dataset.
              </span>
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)', marginBottom: 18 }}>
              Current session: <strong>{user?.name}</strong> ({user?.role})
            </p>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setConfirmOpen(true)}
            >
              <RotateCcw size={16} /> Reset Demo Data
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Reset All Demo Data?"
        message="This will clear your local edits and restore the original Web-Accessibility-Issue-Tracker demo records in LocalStorage."
        confirmLabel="Reset Data"
        onConfirm={handleReset}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
}
