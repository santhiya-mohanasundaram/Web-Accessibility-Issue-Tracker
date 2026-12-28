export const PROJECT_STANDARDS = [
  { value: 'WCAG 2.1 AA', label: 'WCAG 2.1 Level AA (Recommended)' },
  { value: 'WCAG 2.2 AA', label: 'WCAG 2.2 Level AA' },
  { value: 'WCAG 2.1 AAA', label: 'WCAG 2.1 Level AAA' },
  { value: 'Section 508', label: 'Section 508 Compliance' },
];

export function validateProjectForm(form) {
  const errors = {};
  if (!form.name || !form.name.trim()) {
    errors.name = 'Project name is required.';
  } else if (form.name.trim().length < 3) {
    errors.name = 'Project name must be at least 3 characters.';
  }
  if (!form.description || !form.description.trim()) {
    errors.description = 'Description is required.';
  }
  return errors;
}

export function getProjectSummaryCounts(projectId, websites = [], audits = [], issues = []) {
  return {
    websites: websites.filter((w) => w.projectId === projectId).length,
    audits: audits.filter((a) => a.projectId === projectId).length,
    issues: issues.filter((i) => i.projectId === projectId).length,
  };
}
