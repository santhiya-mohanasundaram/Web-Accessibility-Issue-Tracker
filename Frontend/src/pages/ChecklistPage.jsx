import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle, AlertTriangle, MinusCircle } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CHECKLIST_CATEGORIES, CHECKLIST_STATUSES } from '../data/checklistTemplate';
import { StatCard } from '../components/StatCard';

const STATUS_CLASS = {
  Passed: 'active-passed',
  Failed: 'active-failed',
  'Needs Review': 'active-needs-review',
  'Not Applicable': 'active-not-applicable',
};

export function ChecklistPage() {
  const { data, setChecklistItemStatus } = useAppData();
  const { can } = useAuth();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const initialSite = searchParams.get('websiteId') || data.websites[0]?.id || '';
  const [selectedWebsiteId, setSelectedWebsiteId] = useState(initialSite);
  const [activeCategory, setActiveCategory] = useState('all');

  const canEdit = can('canEditChecklist');
  const currentResults = data.checklistResults[selectedWebsiteId] || {};

  const summary = useMemo(() => {
    const counts = { Passed: 0, Failed: 0, 'Needs Review': 0, 'Not Applicable': 0 };
    CHECKLIST_CATEGORIES.forEach((cat) => {
      cat.items.forEach((item) => {
        const status = currentResults[item.id];
        if (status && counts[status] !== undefined) counts[status] += 1;
      });
    });
    return counts;
  }, [currentResults]);

  const totalItems = CHECKLIST_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);
  const completedItems =
    summary.Passed + summary.Failed + summary['Needs Review'] + summary['Not Applicable'];
  const progressPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  const visibleCategories =
    activeCategory === 'all'
      ? CHECKLIST_CATEGORIES
      : CHECKLIST_CATEGORIES.filter((c) => c.id === activeCategory);

  const handleSelectStatus = (itemId, status) => {
    if (!selectedWebsiteId) return;
    if (!canEdit) {
      showToast('Only Admin or Accessibility Auditor can update checklist items.', 'warning');
      return;
    }
    setChecklistItemStatus(selectedWebsiteId, itemId, status);
    showToast(`Marked as "${status}"`, 'success', 1800);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Accessibility Checklist</h2>
          <p>Evaluate all 8 core manual accessibility categories per registered website.</p>
        </div>
        <div className="page-header-actions">
          <select
            className="form-select"
            value={selectedWebsiteId}
            onChange={(e) => setSelectedWebsiteId(e.target.value)}
            aria-label="Select website for checklist"
            style={{ minWidth: 240 }}
          >
            {data.websites.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!canEdit && (
        <div className="alert alert-info">
          <span>
            Viewing in read-only mode. Switch to <strong>Admin</strong> or{' '}
            <strong>Accessibility Auditor</strong> role to modify checklist statuses.
          </span>
        </div>
      )}

      <div className="checklist-summary">
        <StatCard label="Passed" value={summary.Passed} icon={CheckCircle2} color="green" />
        <StatCard label="Failed" value={summary.Failed} icon={XCircle} color="red" />
        <StatCard label="Needs Review" value={summary['Needs Review']} icon={AlertTriangle} color="orange" />
        <StatCard label="Not Applicable" value={summary['Not Applicable']} icon={MinusCircle} color="indigo" />
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <div className="card-body" style={{ padding: '14px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13 }}>
            <strong>Checklist Evaluation Progress</strong>
            <span style={{ color: 'var(--color-text-muted)' }}>
              {completedItems} / {totalItems} criteria evaluated ({progressPct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label="Checklist categories">
        <button
          type="button"
          className={`tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          All Categories ({CHECKLIST_CATEGORIES.length})
        </button>
        {CHECKLIST_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {visibleCategories.map((category) => (
          <section key={category.id} className="card">
            <div className="card-header">
              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
              <span className="badge badge-indigo">{category.wcag}</span>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {category.items.map((item) => {
                const currentStatus = currentResults[item.id] || '';
                return (
                  <div key={item.id} className="checklist-item">
                    <div className="checklist-item-header">
                      <div>
                        <strong style={{ fontSize: 14 }}>{item.criterion}</strong>
                        <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
                          Criterion WCAG {item.wcag}
                        </div>
                      </div>
                      <div className="checklist-status-group" role="group" aria-label={`Status for ${item.criterion}`}>
                        {CHECKLIST_STATUSES.map((status) => (
                          <button
                            key={status}
                            type="button"
                            className={`status-pill-btn ${currentStatus === status ? STATUS_CLASS[status] : ''}`}
                            onClick={() => handleSelectStatus(item.id, status)}
                            aria-pressed={currentStatus === status}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
