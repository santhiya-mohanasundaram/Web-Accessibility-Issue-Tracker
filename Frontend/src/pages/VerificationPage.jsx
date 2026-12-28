import { useState } from 'react';
import { ShieldCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/Modal';
import { SeverityBadge, StatusBadge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';

export function VerificationPage() {
  const { data, addVerification } = useAppData();
  const { can, user } = useAuth();
  const { showToast } = useToast();

  const [activeIssue, setActiveIssue] = useState(null);
  const [decision, setDecision] = useState('Verified');
  const [notes, setNotes] = useState('');

  const canVerify = can('canVerifyFixes');
  const pendingFixes = data.issues.filter((i) => i.status === 'Fixed');

  const openVerify = (issue, defaultDecision) => {
    setActiveIssue(issue);
    setDecision(defaultDecision);
    setNotes('');
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!activeIssue) return;
    addVerification({
      issueId: activeIssue.id,
      verifiedBy: user.id,
      status: decision,
      notes: notes.trim() || `Marked as ${decision} by ${user.name}.`,
    });
    showToast(
      `Issue ${activeIssue.id} marked as ${decision}.`,
      decision === 'Verified' ? 'success' : 'warning'
    );
    setActiveIssue(null);
  };

  const getUserName = (id) => data.users.find((u) => u.id === id)?.name || 'Unknown';
  const getIssueTitle = (id) => data.issues.find((i) => i.id === id)?.title || id;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Fix Verification Queue</h2>
          <p>Re-test developer fixes and record formal verification outcomes.</p>
        </div>
      </div>

      {!canVerify && (
        <div className="alert alert-info">
          <span>
            Only <strong>Admin</strong> and <strong>Accessibility Auditor</strong> roles can sign
            off or reopen fixes.
          </span>
        </div>
      )}

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <h3>Awaiting Verification ({pendingFixes.length})</h3>
            <p>Issues marked as Fixed by developers ready for QA sign-off</p>
          </div>
        </div>
        {pendingFixes.length === 0 ? (
          <EmptyState
            icon={ShieldCheck}
            title="All caught up"
            description="No issues are currently awaiting verification."
          />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Issue</th>
                  <th>Severity</th>
                  <th>Developer</th>
                  <th>Updated</th>
                  {canVerify && <th>Decision</th>}
                </tr>
              </thead>
              <tbody>
                {pendingFixes.map((issue) => (
                  <tr key={issue.id}>
                    <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{issue.id}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{issue.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        {issue.websiteUrl}
                      </div>
                    </td>
                    <td>
                      <SeverityBadge severity={issue.severity} />
                    </td>
                    <td>{getUserName(issue.assigneeId)}</td>
                    <td style={{ color: 'var(--color-text-muted)' }}>{issue.updatedAt}</td>
                    {canVerify && (
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => openVerify(issue, 'Verified')}
                          >
                            <CheckCircle2 size={14} /> Verify
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => openVerify(issue, 'In Progress')}
                          >
                            <RotateCcw size={14} /> Reopen
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3>Verification History ({data.verifications.length})</h3>
            <p>Audit trail of completed fix verification checks</p>
          </div>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Issue ID</th>
                <th>Issue Title</th>
                <th>Outcome</th>
                <th>Verified By</th>
                <th>Notes</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.verifications.map((rec) => (
                <tr key={rec.id}>
                  <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{rec.issueId}</td>
                  <td style={{ fontWeight: 600 }}>{getIssueTitle(rec.issueId)}</td>
                  <td>
                    <StatusBadge status={rec.status} />
                  </td>
                  <td>{getUserName(rec.verifiedBy)}</td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{rec.notes}</td>
                  <td style={{ color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                    {rec.verifiedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeIssue)}
        onClose={() => setActiveIssue(null)}
        title={
          activeIssue
            ? `${decision === 'Verified' ? 'Verify' : 'Reopen'} ${activeIssue.id}`
            : 'Verification'
        }
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setActiveIssue(null)}>
              Cancel
            </button>
            <button
              type="submit"
              form="verify-form"
              className={`btn ${decision === 'Verified' ? 'btn-success' : 'btn-primary'}`}
            >
              Confirm {decision === 'Verified' ? 'Verification' : 'Reopen'}
            </button>
          </>
        }
      >
        <form id="verify-form" onSubmit={handleConfirm}>
          <p style={{ marginBottom: 14, color: 'var(--color-text-secondary)' }}>
            Recording verification decision for <strong>{activeIssue?.title}</strong>.
          </p>
          <div className="form-group">
            <label htmlFor="ver-notes" className="form-label">Verification Notes</label>
            <textarea
              id="ver-notes"
              className="form-textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Document assistive technology tested, contrast readings, or remaining defects..."
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
