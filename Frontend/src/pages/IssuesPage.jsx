import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  Search,
  Bug,
  MessageSquare,
  Send,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  CHECKLIST_CATEGORIES,
  SEVERITY_LEVELS,
  ISSUE_STATUSES,
} from '../data/checklistTemplate';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { SeverityBadge, StatusBadge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: CHECKLIST_CATEGORIES[0].name,
  websiteId: '',
  websiteUrl: '',
  severity: 'High',
  status: 'Open',
  assigneeId: '',
  suggestedSolution: '',
};

export function IssuesPage() {
  const { data, addIssue, updateIssue, deleteIssue, addIssueComment } = useAppData();
  const { can, user } = useAuth();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [detailIssueId, setDetailIssueId] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const canCreate = can('canCreateIssues');
  const canEdit = can('canEditIssues');
  const canDelete = can('canDeleteIssues');
  const canAssign = can('canAssignIssues');

  const developers = data.users.filter((u) => u.role === 'Developer');
  const detailIssue = data.issues.find((i) => i.id === detailIssueId) || null;

  const filtered = data.issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(search.toLowerCase()) ||
      issue.id.toLowerCase().includes(search.toLowerCase()) ||
      issue.websiteUrl.toLowerCase().includes(search.toLowerCase()) ||
      issue.category.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = !severityFilter || issue.severity === severityFilter;
    const matchesStatus = !statusFilter || issue.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const openCreate = () => {
    const firstSite = data.websites[0];
    setEditing(null);
    setForm({
      ...EMPTY_FORM,
      websiteId: firstSite?.id || '',
      websiteUrl: firstSite?.url || '',
    });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (issue) => {
    setEditing(issue);
    setForm({
      title: issue.title,
      description: issue.description,
      category: issue.category,
      websiteId: issue.websiteId,
      websiteUrl: issue.websiteUrl,
      severity: issue.severity,
      status: issue.status,
      assigneeId: issue.assigneeId || '',
      suggestedSolution: issue.suggestedSolution || '',
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleWebsiteChange = (websiteId) => {
    const site = data.websites.find((w) => w.id === websiteId);
    setForm((prev) => ({
      ...prev,
      websiteId,
      websiteUrl: site?.url || prev.websiteUrl,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.title.trim()) next.title = 'Issue title is required.';
    if (!form.description.trim()) next.description = 'Description is required.';
    if (!form.websiteUrl.trim()) next.websiteUrl = 'Affected website URL is required.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const site = data.websites.find((w) => w.id === form.websiteId);
    const payload = {
      ...form,
      projectId: site?.projectId || editing?.projectId || '',
      reporterId: editing?.reporterId || user?.id || '',
    };

    if (editing) {
      updateIssue(editing.id, payload);
      showToast(`Issue ${editing.id} updated.`, 'success');
    } else {
      addIssue(payload);
      showToast('New accessibility issue created.', 'success');
    }
    setModalOpen(false);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !detailIssue) return;
    addIssueComment(detailIssue.id, {
      authorId: user.id,
      authorName: user.name,
      text: commentText.trim(),
    });
    setCommentText('');
    showToast('Comment added.', 'success', 1800);
  };

  const getUserName = (id) => data.users.find((u) => u.id === id)?.name || 'Unassigned';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Accessibility Issues</h2>
          <p>Classify defects, assign developers, add solutions, and track remediation progress.</p>
        </div>
        {canCreate && (
          <div className="page-header-actions">
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <Plus size={16} /> Log Issue
            </button>
          </div>
        )}
      </div>

      <div className="toolbar">
        <div className="search-box input-with-icon">
          <span className="icon-left">
            <Search size={16} />
          </span>
          <input
            type="search"
            className="form-input"
            placeholder="Search ID, title, category, or URL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search issues"
          />
        </div>
        <select
          className="form-select"
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          aria-label="Filter by severity"
        >
          <option value="">All Severities</option>
          {SEVERITY_LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
        <select
          className="form-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          {ISSUE_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Bug}
            title="No matching issues"
            description="Adjust your search filters or log a new accessibility issue."
          />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title &amp; Category</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Assignee</th>
                  <th>Comments</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((issue) => (
                  <tr key={issue.id}>
                    <td style={{ fontWeight: 700, color: 'var(--color-primary)', whiteSpace: 'nowrap' }}>
                      {issue.id}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{issue.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
                        {issue.category}
                      </div>
                    </td>
                    <td>
                      <SeverityBadge severity={issue.severity} />
                    </td>
                    <td>
                      <StatusBadge status={issue.status} />
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{getUserName(issue.assigneeId)}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--color-text-muted)' }}>
                        <MessageSquare size={14} /> {issue.comments?.length || 0}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon"
                          onClick={() => setDetailIssueId(issue.id)}
                          aria-label={`View details for ${issue.id}`}
                          title="View & comment"
                        >
                          <Eye size={15} />
                        </button>
                        {canEdit && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            onClick={() => openEdit(issue)}
                            aria-label={`Edit ${issue.id}`}
                            title="Edit issue"
                          >
                            <Pencil size={15} />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            onClick={() => setConfirmDelete(issue)}
                            aria-label={`Delete ${issue.id}`}
                            title="Delete issue"
                            style={{ color: 'var(--color-critical)' }}
                          >
                            <Trash2 size={15} />
                          </button>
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

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Issue ${editing.id}` : 'Log Accessibility Issue'}
        size="lg"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="issue-form" className="btn btn-primary">
              {editing ? 'Save Changes' : 'Create Issue'}
            </button>
          </>
        }
      >
        <form id="issue-form" onSubmit={handleSave} noValidate>
          <div className="form-group">
            <label htmlFor="iss-title" className="form-label">
              Issue Title <span className="required">*</span>
            </label>
            <input
              id="iss-title"
              type="text"
              className={`form-input ${errors.title ? 'error' : ''}`}
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Missing label on search input"
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-grid" style={{ marginBottom: 14 }}>
            <div className="form-group">
              <label htmlFor="iss-category" className="form-label">Category</label>
              <select
                id="iss-category"
                className="form-select"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                {CHECKLIST_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="iss-website" className="form-label">Registered Website</label>
              <select
                id="iss-website"
                className="form-select"
                value={form.websiteId}
                onChange={(e) => handleWebsiteChange(e.target.value)}
              >
                <option value="">Select website</option>
                {data.websites.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full">
              <label htmlFor="iss-url" className="form-label">
                Affected Website URL <span className="required">*</span>
              </label>
              <input
                id="iss-url"
                type="url"
                className={`form-input ${errors.websiteUrl ? 'error' : ''}`}
                value={form.websiteUrl}
                onChange={(e) => setForm((p) => ({ ...p, websiteUrl: e.target.value }))}
                placeholder="https://example.com/page"
              />
              {errors.websiteUrl && <span className="form-error">{errors.websiteUrl}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="iss-severity" className="form-label">Severity</label>
              <select
                id="iss-severity"
                className="form-select"
                value={form.severity}
                onChange={(e) => setForm((p) => ({ ...p, severity: e.target.value }))}
              >
                {SEVERITY_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="iss-status" className="form-label">Status</label>
              <select
                id="iss-status"
                className="form-select"
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              >
                {ISSUE_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full">
              <label htmlFor="iss-assignee" className="form-label">Assign Developer</label>
              <select
                id="iss-assignee"
                className="form-select"
                value={form.assigneeId}
                onChange={(e) => setForm((p) => ({ ...p, assigneeId: e.target.value }))}
                disabled={!canAssign && Boolean(editing)}
              >
                <option value="">Unassigned</option>
                {(developers.length > 0 ? developers : data.users).map((dev) => (
                  <option key={dev.id} value={dev.id}>
                    {dev.name} ({dev.jobTitle || dev.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="iss-desc" className="form-label">
              Issue Description <span className="required">*</span>
            </label>
            <textarea
              id="iss-desc"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Describe the barrier experienced by users and how to reproduce it."
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="iss-solution" className="form-label">Suggested Solution</label>
            <textarea
              id="iss-solution"
              className="form-textarea"
              value={form.suggestedSolution}
              onChange={(e) => setForm((p) => ({ ...p, suggestedSolution: e.target.value }))}
              placeholder="Recommended HTML/ARIA/CSS remediation steps."
            />
          </div>
        </form>
      </Modal>

      {/* Details & Comments Modal */}
      <Modal
        isOpen={Boolean(detailIssue)}
        onClose={() => {
          setDetailIssueId(null);
          setCommentText('');
        }}
        title={detailIssue ? `${detailIssue.id}: ${detailIssue.title}` : 'Issue Details'}
        size="lg"
        footer={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setDetailIssueId(null)}
          >
            Close
          </button>
        }
      >
        {detailIssue && (
          <div>
            <div className="issue-detail-meta">
              <div className="issue-detail-field">
                <label>Severity</label>
                <SeverityBadge severity={detailIssue.severity} />
              </div>
              <div className="issue-detail-field">
                <label>Status</label>
                <StatusBadge status={detailIssue.status} />
              </div>
              <div className="issue-detail-field">
                <label>Category</label>
                <span>{detailIssue.category}</span>
              </div>
              <div className="issue-detail-field">
                <label>Assigned Developer</label>
                <strong>{getUserName(detailIssue.assigneeId)}</strong>
              </div>
              <div className="issue-detail-field" style={{ gridColumn: '1 / -1' }}>
                <label>Affected URL</label>
                <a href={detailIssue.websiteUrl} target="_blank" rel="noreferrer">
                  {detailIssue.websiteUrl}
                </a>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <h4 style={{ fontSize: 13.5, marginBottom: 4 }}>Description</h4>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                {detailIssue.description}
              </p>
            </div>

            {detailIssue.suggestedSolution && (
              <div className="alert alert-success" style={{ flexDirection: 'column', gap: 4 }}>
                <strong>Suggested Solution</strong>
                <span>{detailIssue.suggestedSolution}</span>
              </div>
            )}

            <div style={{ marginTop: 18 }}>
              <h4 style={{ fontSize: 14, marginBottom: 8 }}>
                Comments ({detailIssue.comments?.length || 0})
              </h4>

              <div className="comment-list">
                {(detailIssue.comments || []).length === 0 ? (
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                    No comments yet. Start the discussion below.
                  </p>
                ) : (
                  detailIssue.comments.map((cmt) => (
                    <div key={cmt.id} className="comment-item">
                      <div className="comment-item-header">
                        <strong>{cmt.authorName}</strong>
                        <span>{new Date(cmt.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{cmt.text}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleAddComment} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Write a comment or progress update..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  aria-label="Add comment"
                />
                <button type="submit" className="btn btn-primary" disabled={!commentText.trim()}>
                  <Send size={15} /> Post
                </button>
              </form>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        title="Delete Issue"
        message={`Permanently delete issue "${confirmDelete?.id}: ${confirmDelete?.title}"?`}
        onConfirm={() => {
          deleteIssue(confirmDelete.id);
          showToast('Issue deleted.', 'success');
        }}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}
