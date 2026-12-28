import { exportToCsv } from './csvService';
import { CHECKLIST_CATEGORIES } from '../data/checklistTemplate';

export function exportAuditsCsv(audits = [], websites = []) {
  const siteMap = Object.fromEntries(websites.map((w) => [w.id, w.name]));
  const rows = audits.map((a) => ({
    ...a,
    websiteName: siteMap[a.websiteId] || 'Unknown',
  }));
  exportToCsv(
    'manual-audits-report.csv',
    [
      { key: 'title', label: 'Audit Title' },
      { key: 'websiteName', label: 'Website' },
      { key: 'date', label: 'Date' },
      { key: 'status', label: 'Status' },
      { key: 'notes', label: 'Notes' },
    ],
    rows
  );
}

export function exportChecklistCsv(websiteName, resultsMap = {}) {
  const rows = [];
  CHECKLIST_CATEGORIES.forEach((cat) => {
    cat.items.forEach((item) => {
      rows.push({
        category: cat.name,
        criterion: item.criterion,
        wcag: item.wcag,
        status: resultsMap[item.id] || 'Not Evaluated',
      });
    });
  });
  const slug = (websiteName || 'website').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  exportToCsv(
    `checklist-${slug}.csv`,
    [
      { key: 'category', label: 'Category' },
      { key: 'criterion', label: 'Criterion' },
      { key: 'wcag', label: 'WCAG' },
      { key: 'status', label: 'Status' },
    ],
    rows
  );
}
