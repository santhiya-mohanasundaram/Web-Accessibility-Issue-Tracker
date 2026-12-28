export const ISSUE_TRANSITIONS = {
  Open: ['Assigned', 'In Progress', 'Rejected'],
  Assigned: ['In Progress', 'Fixed', 'Rejected'],
  'In Progress': ['Fixed', 'Assigned', 'Rejected'],
  Fixed: ['Verified', 'In Progress'],
  Verified: ['In Progress'],
  Rejected: ['Open'],
};

export function filterIssues(issues = [], { search = '', severity = '', status = '', projectId = '' } = {}) {
  const q = search.trim().toLowerCase();
  return issues.filter((issue) => {
    const matchesSearch =
      !q ||
      issue.id.toLowerCase().includes(q) ||
      issue.title.toLowerCase().includes(q) ||
      (issue.category || '').toLowerCase().includes(q) ||
      (issue.websiteUrl || '').toLowerCase().includes(q);
    const matchesSeverity = !severity || issue.severity === severity;
    const matchesStatus = !status || issue.status === status;
    const matchesProject = !projectId || issue.projectId === projectId;
    return matchesSearch && matchesSeverity && matchesStatus && matchesProject;
  });
}
