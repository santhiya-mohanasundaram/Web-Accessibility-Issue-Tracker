import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  Globe,
  ExternalLink,
  Search,
  ClipboardCheck,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { WEBSITE_CATEGORIES } from '../data/demoWebsites';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EmptyState } from '../components/EmptyState';

const PAGE_SIZE = 5;

const normalizeUrl = (raw) => raw.trim().replace(/\/+$/, '').toLowerCase();

export function WebsitesPage() {
  const { data, updateWebsite, deleteWebsite, addAudit } = useAppData();
  const { can, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [envFilter, setEnvFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const [viewingSite, setViewingSite] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    projectId: '',
    name: '',
    url: '',
    environment: 'Production',
    category: WEBSITE_CATEGORIES[0],
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);

  const canManage = can('canManageWebsites');

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = data.websites.filter((w) => {
      const matchesSearch =
        !q ||
        w.name.toLowerCase().includes(q) ||
        w.url.toLowerCase().includes(q);
      const matchesProject = !projectFilter || w.projectId === projectFilter;
      const matchesEnv = !envFilter || w.environment === envFilter;
      return matchesSearch && matchesProject && matchesEnv;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'oldest') {
        return (a.createdAt || '').localeCompare(b.createdAt || '');
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'lastAudited') {
        return (b.lastAudited || '').localeCompare(a.lastAudited || '');
      }
      // newest
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });

    return sorted;
  }, [data.websites, search, projectFilter, envFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filteredAndSorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openEdit = (site) => {
    setEditing(site);
    setForm({
      projectId: site.projectId,
      name: site.name,
      url: site.url,
      environment: site.environment,
      category: site.category || WEBSITE_CATEGORIES[0],
      description: site.description || '',
    });
    setErrors({});
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.projectId) next.projectId = 'Please select a project.';
    if (!form.name.trim()) next.name = 'Website name is required.';
    if (!form.url.trim()) {
      next.url = 'URL is required.';
    } else {
      try {
        const parsed = new URL(form.url.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          next.url = 'URL must start with http:// or https://';
        }
      } catch {
        next.url = 'Enter a valid URL (include https://).';
      }
    }
    if (!next.url) {
      const normalized = normalizeUrl(form.url);
      const duplicate = data.websites.some(
        (site) => site.id !== editing.id && normalizeUrl(site.url) === normalized
      );
      if (duplicate) next.url = 'Another website already uses this URL.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    updateWebsite(editing.id, {
      ...form,
      name: form.name.trim(),
      url: form.url.trim(),
      description: form.description.trim(),
    });
    showToast('Website updated successfully.', 'success');
    setEditing(null);
  };

  const handleStartManualAudit = (site) => {
    const existingActive = data.audits.find(
      (a) => a.websiteId === site.id && a.status !== 'Completed'
    );
    if (!existingActive) {
      addAudit({
        title: `Manual Audit - ${site.name}`,
        websiteId: site.id,
        projectId: site.projectId,
        auditorId: user?.id || '',
        date: new Date().toISOString().slice(0, 10),
        status: 'In Progress',
        notes: 'Manual accessibility checklist evaluation started.',
      });
    }
    showToast(`Opening manual checklist for ${site.name}`, 'info', 2200);
    navigate(`/checklist?websiteId=${site.id}`);
  };

  const getProjectName = (id) => data.projects.find((p) => p.id === id)?.name || 'Unassigned';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Registered Websites</h2>
          <p>Search, filter, manage target URLs, and launch manual WCAG audits.</p>
        </div>
        {canManage && (
          <div className="page-header-actions">
            <Link to="/websites/new" className="btn btn-primary">
              <Plus size={16} /> Add Website
            </Link>
          </div>
        )}
      </div>

      {data.websites.length > 0 && (
        <div className="toolbar">
          <div className="search-box input-with-icon">
            <span className="icon-left">
              <Search size={16} />
            </span>
            <input
              type="search"
              className="form-input"
              placeholder="Search website name or URL..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search websites"
            />
          </div>

          <select
            className="form-select"
            value={projectFilter}
            onChange={(e) => {
              setProjectFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by project"
          >
            <option value="">All Projects</option>
            {data.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            className="form-select"
            value={envFilter}
            onChange={(e) => {
              setEnvFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by environment"
          >
            <option value="">All Environments</option>
            <option value="Production">Production</option>
            <option value="Staging">Staging</option>
            <option value="Development">Development</option>
          </select>

          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort websites"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="name">Sort: Name (A-Z)</option>
            <option value="lastAudited">Sort: Last Audited</option>
          </select>
        </div>
      )}

      <div className="card">
        {data.websites.length === 0 ? (
          <EmptyState
            icon={Globe}
            title="No websites registered yet"
            description="Register your first website URL or choose from our demo websites (W3C Accessibility, GOV.UK, Mozilla, Example Website) to start manual auditing."
            action={
              canManage && (
                <Link to="/websites/new" className="btn btn-primary">
                  <Plus size={16} /> Add Your First Website
                </Link>
              )
            }
          />
        ) : filteredAndSorted.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No websites match your filters"
            description="Try clearing your search term or changing the selected project/environment filter."
          />
        ) : (
          <>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Website Name</th>
                    <th>Website URL</th>
                    <th>Project</th>
                    <th>Environment</th>
                    <th>Issues</th>
                    <th>Last Audited</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((site) => {
                    const issueCount = data.issues.filter((i) => i.websiteId === site.id).length;
                    return (
                      <tr key={site.id}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{site.name}</div>
                          {site.category && (
                            <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                              {site.category}
                            </div>
                          )}
                        </td>
                        <td>
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noreferrer"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                          >
                            {site.url} <ExternalLink size={13} />
                          </a>
                        </td>
                        <td>{getProjectName(site.projectId)}</td>
                        <td>
                          <span
                            className={`badge ${
                              site.environment === 'Production'
                                ? 'badge-purple'
                                : site.environment === 'Staging'
                                ? 'badge-indigo'
                                : 'badge-neutral'
                            }`}
                          >
                            {site.environment}
                          </span>
                        </td>
                        <td style={{ fontWeight: 700 }}>{issueCount}</td>
                        <td style={{ color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                          {site.lastAudited || 'Not audited yet'}
                        </td>
                        <td>
                          <div className="table-actions">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handleStartManualAudit(site)}
                              title="Start manual accessibility audit"
                            >
                              <ClipboardCheck size={14} /> Start Manual Audit
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-icon"
                              onClick={() => setViewingSite(site)}
                              aria-label={`View ${site.name}`}
                              title="View details"
                            >
                              <Eye size={15} />
                            </button>
                            {canManage && (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-icon"
                                  onClick={() => openEdit(site)}
                                  aria-label={`Edit ${site.name}`}
                                  title="Edit website"
                                >
                                  <Pencil size={15} />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-icon"
                                  onClick={() => setConfirmDelete(site)}
                                  aria-label={`Delete ${site.name}`}
                                  title="Delete website"
                                  style={{ color: 'var(--color-critical)' }}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-bar">
              <span>
                Showing {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filteredAndSorted.length)} of{' '}
                {filteredAndSorted.length} websites
              </span>
              <div className="pagination-controls">
                <button
                  type="button"
                  className="page-btn"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`page-btn ${safePage === pageNum ? 'active' : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  className="page-btn"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* View Website Modal */}
      <Modal
        isOpen={Boolean(viewingSite)}
        onClose={() => setViewingSite(null)}
        title={viewingSite ? viewingSite.name : 'Website Details'}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setViewingSite(null)}>
              Close
            </button>
            {viewingSite && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const target = viewingSite;
                  setViewingSite(null);
                  handleStartManualAudit(target);
                }}
              >
                <ClipboardCheck size={15} /> Start Manual Audit
              </button>
            )}
          </>
        }
      >
        {viewingSite && (
          <div className="issue-detail-meta">
            <div className="issue-detail-field" style={{ gridColumn: '1 / -1' }}>
              <label>Website URL</label>
              <a href={viewingSite.url} target="_blank" rel="noreferrer">
                {viewingSite.url}
              </a>
            </div>
            <div className="issue-detail-field">
              <label>Project</label>
              <strong>{getProjectName(viewingSite.projectId)}</strong>
            </div>
            <div className="issue-detail-field">
              <label>Environment</label>
              <span>{viewingSite.environment}</span>
            </div>
            <div className="issue-detail-field">
              <label>Category</label>
              <span>{viewingSite.category || '—'}</span>
            </div>
            <div className="issue-detail-field">
              <label>Last Audited</label>
              <span>{viewingSite.lastAudited || 'Not audited yet'}</span>
            </div>
            <div className="issue-detail-field" style={{ gridColumn: '1 / -1' }}>
              <label>Description</label>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 13.5 }}>
                {viewingSite.description || 'No description provided.'}
              </p>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Website Modal */}
      <Modal
        isOpen={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Edit Website Details"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setEditing(null)}>
              Cancel
            </button>
            <button type="submit" form="edit-website-form" className="btn btn-primary">
              Save Changes
            </button>
          </>
        }
      >
        <form id="edit-website-form" onSubmit={handleSaveEdit} noValidate>
          <div className="form-group">
            <label htmlFor="edit-web-proj" className="form-label">
              Project <span className="required">*</span>
            </label>
            <select
              id="edit-web-proj"
              className={`form-select ${errors.projectId ? 'error' : ''}`}
              value={form.projectId}
              onChange={(e) => setForm((p) => ({ ...p, projectId: e.target.value }))}
            >
              <option value="">Select project</option>
              {data.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.projectId && <span className="form-error">{errors.projectId}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="edit-web-name" className="form-label">
              Website Name <span className="required">*</span>
            </label>
            <input
              id="edit-web-name"
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="edit-web-url" className="form-label">
              Website URL <span className="required">*</span>
            </label>
            <input
              id="edit-web-url"
              type="url"
              className={`form-input ${errors.url ? 'error' : ''}`}
              value={form.url}
              onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
            />
            {errors.url && <span className="form-error">{errors.url}</span>}
          </div>

          <div className="form-grid" style={{ marginBottom: 14 }}>
            <div className="form-group">
              <label htmlFor="edit-web-env" className="form-label">Environment</label>
              <select
                id="edit-web-env"
                className="form-select"
                value={form.environment}
                onChange={(e) => setForm((p) => ({ ...p, environment: e.target.value }))}
              >
                <option value="Production">Production</option>
                <option value="Staging">Staging</option>
                <option value="Development">Development</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="edit-web-cat" className="form-label">Category</label>
              <select
                id="edit-web-cat"
                className="form-select"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                {WEBSITE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="edit-web-desc" className="form-label">Description</label>
            <textarea
              id="edit-web-desc"
              className="form-textarea"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        title="Delete Website"
        message={`Remove "${confirmDelete?.name}" and its linked audits, checklist results, and issues?`}
        onConfirm={() => {
          deleteWebsite(confirmDelete.id);
          showToast('Website deleted.', 'success');
        }}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}
