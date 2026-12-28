import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, ClipboardCheck, ListChecks } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { StatusBadge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';

const EMPTY_FORM = {
  title: '',
  websiteId: '',
  auditorId: '',
  date: new Date().toISOString().slice(0, 10),
  status: 'Planned',
  notes: '',
};

export function AuditsPage() {
  const { data, addAudit, updateAudit, deleteAudit } = useAppData();
  const { can, user } = useAuth();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);

  const canManage = can('canCreateAudits');

  const filtered = data.audits.filter((a) => !statusFilter || a.status === statusFilter);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...EMPTY_FORM,
      websiteId: data.websites[0]?.id || '',
      auditorId: user?.id || '',
      date: new Date().toISOString().slice(0, 10),
    });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (audit) => {
    setEditing(audit);
    setForm({
      title: audit.title,
      websiteId: audit.websiteId,
      auditorId: audit.auditorId,
      date: audit.date,
      status: audit.status,
      notes: audit.notes || '',
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.title.trim()) next.title = 'Audit title is required.';
    if (!form.websiteId) next.websiteId = 'Select a target website.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const website = data.websites.find((w) => w.id === form.websiteId);
    const payload = {
      ...form,
      projectId: website?.projectId || '',
    };

    if (editing) {
      updateAudit(editing.id, payload);
      showToast('Audit session updated.', 'success');
    } else {
      addAudit(payload);
      showToast('Manual audit created.', 'success');
    }
    setModalOpen(false);
  };

  const getSiteName = (id) => data.websites.find((w) => w.id === id)?.name || 'Unknown website';
  const getUserName = (id) => data.users.find((u) => u.id === id)?.name || 'Unassigned';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Manual Audit Sessions</h2>
          <p>Plan, execute, and document manual WCAG evaluations for registered websites.</p>
        </div>
        {canManage && (
          <div className="page-header-actions">
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <Plus size={16} /> New Manual Audit
            </button>
          </div>
        )}
      </div>

      <div className="toolbar">
        <select
          className="form-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter audits by status"
        >
          <option value="">All Statuses</option>
          <option value="Planned">Planned</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="card">
        {filtered.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="No audit sessions found"
            description="Create a manual audit session to record scope, date, and auditor notes."
          />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Audit Title</th>
                  <th>Website</th>
                  <th>Auditor</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((audit) => (
                  <tr key={audit.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{audit.title}</div>
                      {audit.notes && (
                        <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
                          {audit.notes}
                        </div>
                      )}
                    </td>
                    <td>{getSiteName(audit.websiteId)}</td>
                    <td>{getUserName(audit.auditorId)}</td>
                    <td style={{ color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>{audit.date}</td>
                    <td>
                      <StatusBadge status={audit.status} />
                    </td>
                    <td>
                      <div className="table-actions">
                        <Link
                          to={`/checklist?websiteId=${audit.websiteId}`}
                          className="btn btn-secondary btn-sm"
                          title="Open checklist for this website"
                        >
                          <ListChecks size={14} /> Checklist
                        </Link>
                        {canManage && (
                          <>
                            <button
                              type="button"
                              className="btn btn-ghost btn-icon"
                              onClick={() => openEdit(audit)}
                              aria-label={`Edit ${audit.title}`}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-icon"
                              onClick={() => setConfirmDelete(audit)}
                              aria-label={`Delete ${audit.title}`}
                              style={{ color: 'var(--color-critical)' }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Manual Audit' : 'Create Manual Audit'}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="audit-form" className="btn btn-primary">
              {editing ? 'Save Changes' : 'Create Audit'}
            </button>
          </>
        }
      >
        <form id="audit-form" onSubmit={handleSave} noValidate>
          <div className="form-group">
            <label htmlFor="aud-title" className="form-label">
              Audit Title <span className="required">*</span>
            </label>
            <input
              id="aud-title"
              type="text"
              className={`form-input ${errors.title ? 'error' : ''}`}
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Q1 Accessibility Regression Audit"
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-grid" style={{ marginBottom: 14 }}>
            <div className="form-group">
              <label htmlFor="aud-site" className="form-label">
                Website <span className="required">*</span>
              </label>
              <select
                id="aud-site"
                className={`form-select ${errors.websiteId ? 'error' : ''}`}
                value={form.websiteId}
                onChange={(e) => setForm((p) => ({ ...p, websiteId: e.target.value }))}
              >
                <option value="">Select website</option>
                {data.websites.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
              {errors.websiteId && <span className="form-error">{errors.websiteId}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="aud-auditor" className="form-label">Auditor</label>
              <select
                id="aud-auditor"
                className="form-select"
                value={form.auditorId}
                onChange={(e) => setForm((p) => ({ ...p, auditorId: e.target.value }))}
              >
                {data.users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="aud-date" className="form-label">Audit Date</label>
              <input
                id="aud-date"
                type="date"
                className="form-input"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label htmlFor="aud-status" className="form-label">Status</label>
              <select
                id="aud-status"
                className="form-select"
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              >
                <option value="Planned">Planned</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="aud-notes" className="form-label">Scope &amp; Notes</label>
            <textarea
              id="aud-notes"
              className="form-textarea"
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              placeholder="Screen readers, browsers, or key user journeys tested"
            />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        title="Delete Audit Session"
        message={`Delete "${confirmDelete?.title}"?`}
        onConfirm={() => {
          deleteAudit(confirmDelete.id);
          showToast('Audit session deleted.', 'success');
        }}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}
