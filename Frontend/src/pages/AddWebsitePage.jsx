import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Globe,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
  AlertCircle,
  Plus,
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { DEMO_WEBSITES, WEBSITE_CATEGORIES } from '../data/demoWebsites';

const normalizeUrl = (raw) => raw.trim().replace(/\/+$/, '').toLowerCase();

const EMPTY_FORM = {
  name: '',
  url: '',
  projectId: '',
  environment: 'Production',
  category: WEBSITE_CATEGORIES[0],
  description: '',
};

export function AddWebsitePage() {
  const { data, addWebsite } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    ...EMPTY_FORM,
    projectId: data.projects[0]?.id || '',
  });
  const [selectedDemoId, setSelectedDemoId] = useState('');
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSelectDemo = (demo) => {
    setSelectedDemoId(demo.id);
    setForm((prev) => ({
      ...prev,
      name: demo.name,
      url: demo.url,
      category: demo.category,
      description: prev.description || demo.description,
    }));
    setErrors((prev) => ({ ...prev, name: '', url: '' }));
    showToast(`Selected "${demo.name}". Choose a project and click Register Website.`, 'info', 2500);
  };

  const handleReset = () => {
    setForm({
      ...EMPTY_FORM,
      projectId: data.projects[0]?.id || '',
    });
    setSelectedDemoId('');
    setErrors({});
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) {
      next.name = 'Website name is required.';
    }
    if (!form.url.trim()) {
      next.url = 'Website URL is required.';
    } else {
      try {
        const parsed = new URL(form.url.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          next.url = 'URL must start with http:// or https://';
        }
      } catch {
        next.url = 'Please enter a valid URL (for example: https://example.com/).';
      }
    }
    if (!form.projectId) {
      next.projectId = 'Please select a project.';
    }
    if (!form.category) {
      next.category = 'Please select a website category.';
    }
    if (!form.description.trim()) {
      next.description = 'Website description is required.';
    }

    // Prevent duplicate URL registration for the same user
    if (!next.url) {
      const normalizedIncoming = normalizeUrl(form.url);
      const duplicate = data.websites.some(
        (site) => normalizeUrl(site.url) === normalizedIncoming
      );
      if (duplicate) {
        next.url = 'This website URL is already registered in your workspace.';
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addWebsite({
      name: form.name.trim(),
      url: form.url.trim(),
      projectId: form.projectId,
      environment: form.environment,
      category: form.category,
      description: form.description.trim(),
    });

    showToast('Website registered successfully! You can now start a manual audit.', 'success');
    navigate('/websites');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Add Website</h2>
          <p>
            Register your own website URL or select a demo website to begin manual accessibility
            auditing.
          </p>
        </div>
        <div className="page-header-actions">
          <Link to="/websites" className="btn btn-secondary">
            <ArrowLeft size={16} /> Back to Websites
          </Link>
        </div>
      </div>

      {data.projects.length === 0 && (
        <div
          className="alert alert-warning"
          style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>
              You don&apos;t have any projects yet. Create a project first so you can assign this
              website to it.
            </span>
          </div>
          <Link to="/projects" className="btn btn-primary btn-sm">
            <Plus size={14} /> Create Project
          </Link>
        </div>
      )}

      {/* Try a Demo Website Section */}
      <section className="card" style={{ marginBottom: 22 }}>
        <div className="card-header">
          <div>
            <h3>Try a Demo Website</h3>
            <p>
              Select a sample website below to auto-fill the form. Selecting a demo website does
              not run an automatic scan or create an audit.
            </p>
          </div>
        </div>
        <div className="card-body">
          <div className="demo-sites-grid">
            {DEMO_WEBSITES.map((demo) => {
              const isSelected = selectedDemoId === demo.id;
              return (
                <article
                  key={demo.id}
                  className={`demo-site-card ${isSelected ? 'selected' : ''}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div>
                      <h4>{demo.name}</h4>
                      <span className="badge badge-indigo" style={{ marginTop: 4 }}>
                        {demo.category}
                      </span>
                    </div>
                    {isSelected && (
                      <CheckCircle2 size={18} color="#6D4AFF" aria-label="Selected" />
                    )}
                  </div>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="demo-site-url"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {demo.url} <ExternalLink size={12} />
                  </a>
                  <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', flex: 1 }}>
                    {demo.description}
                  </p>
                  <div style={{ marginTop: 4 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => handleSelectDemo(demo)}
                    >
                      {isSelected ? 'Selected' : 'Select Website'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="card">
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="stat-icon purple" style={{ width: 36, height: 36 }}>
              <Globe size={18} />
            </div>
            <div>
              <h3>Website Registration Details</h3>
              <p>Complete all required fields to add this URL to your workspace</p>
            </div>
          </div>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid" style={{ marginBottom: 16 }}>
              <div className="form-group">
                <label htmlFor="add-web-name" className="form-label">
                  Website Name <span className="required">*</span>
                </label>
                <input
                  id="add-web-name"
                  type="text"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="e.g. Company Storefront"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="add-web-url" className="form-label">
                  Website URL <span className="required">*</span>
                </label>
                <input
                  id="add-web-url"
                  type="url"
                  className={`form-input ${errors.url ? 'error' : ''}`}
                  placeholder="https://example.com/"
                  value={form.url}
                  onChange={(e) => updateField('url', e.target.value)}
                />
                {errors.url && <span className="form-error">{errors.url}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="add-web-project" className="form-label">
                  Select Project <span className="required">*</span>
                </label>
                <select
                  id="add-web-project"
                  className={`form-select ${errors.projectId ? 'error' : ''}`}
                  value={form.projectId}
                  onChange={(e) => updateField('projectId', e.target.value)}
                >
                  <option value="">Choose a project</option>
                  {data.projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                {errors.projectId && <span className="form-error">{errors.projectId}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="add-web-env" className="form-label">
                  Environment <span className="required">*</span>
                </label>
                <select
                  id="add-web-env"
                  className="form-select"
                  value={form.environment}
                  onChange={(e) => updateField('environment', e.target.value)}
                >
                  <option value="Production">Production</option>
                  <option value="Staging">Staging</option>
                  <option value="Development">Development</option>
                </select>
              </div>

              <div className="form-group full">
                <label htmlFor="add-web-cat" className="form-label">
                  Website Category <span className="required">*</span>
                </label>
                <select
                  id="add-web-cat"
                  className={`form-select ${errors.category ? 'error' : ''}`}
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                >
                  {WEBSITE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && <span className="form-error">{errors.category}</span>}
              </div>

              <div className="form-group full">
                <label htmlFor="add-web-desc" className="form-label">
                  Website Description <span className="required">*</span>
                </label>
                <textarea
                  id="add-web-desc"
                  className={`form-textarea ${errors.description ? 'error' : ''}`}
                  placeholder="Describe the pages, user flows, or accessibility scope for this website."
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                />
                {errors.description && <span className="form-error">{errors.description}</span>}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                paddingTop: 14,
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <button type="submit" className="btn btn-primary">
                <CheckCircle2 size={16} /> Register Website
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                <RotateCcw size={15} /> Reset Form
              </button>
              <Link to="/websites" className="btn btn-ghost">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
