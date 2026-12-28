import { useState } from 'react';
import { Plus, Pencil, Trash2, FolderKanban, Search } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { StatusBadge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';

const EMPTY_FORM = {
  name: '',
  description: '',
  ownerId: '',
  status: 'Active',
  targetStandard: 'WCAG 2.1 AA',
};

export function ProjectsPage() {
  const { data, addProject, updateProject, deleteProject } = useAppData();
  const { can, user } = useAuth();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);

  const canManage = can('canManageProjects');

  const filtered = data.projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, ownerId: user?.id || data.users[0]?.id || '' });
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditing(project);
    setForm({
      name: project.name,
      description: project.description,
      ownerId: project.ownerId,
      status: project.status,
      targetStandard: project.targetStandard,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Project name is required.';
    if (!form.description.trim()) next.description = 'Description is required.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    if (editing) {
      updateProject(editing.id, form);
      showToast('Project updated.', 'success');
    } else {
      addProject(form);
      showToast('Project created.', 'success');
    }
    setModalOpen(false);
  };

  const getUserName = (id) => data.users.find((u) => u.id === id)?.name || 'Unassigned';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Website Projects</h2>
          <p>Organize websites, audits, and accessibility compliance targets by project.</p>
        </div>
        {canManage && (
          <div className="page-header-actions">
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <Plus size={16} /> New Project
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
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search projects"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={FolderKanban}
            title="No projects found"
            description="Create a project to register websites and begin manual accessibility auditing."
            action={
              canManage && (
                <button type="button" className="btn btn-primary" onClick={openCreate}>
                  <Plus size={16} /> Create First Project
                </button>
              )
            }
          />
        </div>
      ) : (
        <div className="projects-grid">
          {filtered.map((project) => {
            const siteCount = data.websites.filter((w) => w.projectId === project.id).length;
            const auditCount = data.audits.filter((a) => a.projectId === project.id).length;
            const issueCount = data.issues.filter((i) => i.projectId === project.id).length;
            return (
              <article key={project.id} className="project-card">
                <div className="project-card-top">
                  <div>
                    <h3>{project.name}</h3>
                    <span className="badge badge-indigo">{project.targetStandard}</span>
                  </div>
                  <StatusBadge status={project.status} />
                </div>

                <p>{project.description}</p>

                <div className="project-meta">
                  <div className="project-meta-item">
                    <strong>{siteCount}</strong>
                    <span>Websites</span>
                  </div>
                  <div className="project-meta-item">
                    <strong>{auditCount}</strong>
                    <span>Audits</span>
                  </div>
                  <div className="project-meta-item">
                    <strong>{issueCount}</strong>
                    <span>Issues</span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 'auto',
                    paddingTop: 10,
                    borderTop: '1px solid var(--color-border)',
                    fontSize: 12.5,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <span>Owner: <strong style={{ color: 'var(--color-text)' }}>{getUserName(project.ownerId)}</strong></span>
                  {canManage && (
                    <div className="table-actions">
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        onClick={() => openEdit(project)}
                        aria-label={`Edit ${project.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        onClick={() => setConfirmDelete(project)}
                        aria-label={`Delete ${project.name}`}
                        style={{ color: 'var(--color-critical)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Project' : 'Create Project'}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="project-form" className="btn btn-primary">
              {editing ? 'Save Changes' : 'Create Project'}
            </button>
          </>
        }
      >
        <form id="project-form" onSubmit={handleSave} noValidate>
          <div className="form-group">
            <label htmlFor="proj-name" className="form-label">
              Project Name <span className="required">*</span>
            </label>
            <input
              id="proj-name"
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Customer Portal"
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="proj-desc" className="form-label">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="proj-desc"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Scope of pages and accessibility goals"
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="proj-owner" className="form-label">Project Owner</label>
              <select
                id="proj-owner"
                className="form-select"
                value={form.ownerId}
                onChange={(e) => setForm((p) => ({ ...p, ownerId: e.target.value }))}
              >
                {data.users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="proj-std" className="form-label">Target Standard</label>
              <select
                id="proj-std"
                className="form-select"
                value={form.targetStandard}
                onChange={(e) => setForm((p) => ({ ...p, targetStandard: e.target.value }))}
              >
                <option value="WCAG 2.1 AA">WCAG 2.1 AA</option>
                <option value="WCAG 2.2 AA">WCAG 2.2 AA</option>
                <option value="WCAG 2.1 AAA">WCAG 2.1 AAA</option>
                <option value="Section 508">Section 508</option>
              </select>
            </div>

            <div className="form-group full">
              <label htmlFor="proj-status" className="form-label">Status</label>
              <select
                id="proj-status"
                className="form-select"
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
              >
                <option value="Active">Active</option>
                <option value="In Review">In Review</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(confirmDelete)}
        title="Delete Project"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? All linked websites, audits, and issues will also be removed.`}
        onConfirm={() => {
          deleteProject(confirmDelete.id);
          showToast('Project deleted.', 'success');
        }}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}
