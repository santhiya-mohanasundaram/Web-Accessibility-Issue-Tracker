export const AUDIT_STATUSES = ['Planned', 'In Progress', 'Completed'];

export function summarizeAudits(audits = []) {
  return {
    total: audits.length,
    planned: audits.filter((a) => a.status === 'Planned').length,
    inProgress: audits.filter((a) => a.status === 'In Progress').length,
    completed: audits.filter((a) => a.status === 'Completed').length,
  };
}

export function getLatestAuditForWebsite(audits = [], websiteId) {
  const matching = audits
    .filter((a) => a.websiteId === websiteId)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return matching[0] || null;
}
