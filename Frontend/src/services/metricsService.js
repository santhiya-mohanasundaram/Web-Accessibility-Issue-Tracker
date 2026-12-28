import { SEVERITY_LEVELS } from '../data/checklistTemplate';

const RESOLVED_STATUSES = new Set(['Fixed', 'Verified']);
const PENDING_STATUSES = new Set(['Open', 'Assigned', 'In Progress']);

const SEVERITY_PENALTY = {
  Critical: 12,
  High: 7,
  Medium: 3,
  Low: 1,
};

export const calculateAccessibilityScore = (issues) => {
  const activeIssues = issues.filter(
    (issue) => issue.status !== 'Verified' && issue.status !== 'Rejected'
  );
  const penalty = activeIssues.reduce(
    (sum, issue) => sum + (SEVERITY_PENALTY[issue.severity] || 2),
    0
  );
  return Math.max(0, Math.min(100, Math.round(100 - penalty)));
};

export const computeDashboardMetrics = (data) => {
  const { projects, websites, audits, issues } = data;
  const criticalIssues = issues.filter(
    (i) => i.severity === 'Critical' && !['Verified', 'Rejected'].includes(i.status)
  ).length;
  const pendingIssues = issues.filter((i) => PENDING_STATUSES.has(i.status)).length;
  const resolvedIssues = issues.filter((i) => RESOLVED_STATUSES.has(i.status)).length;
  const score = calculateAccessibilityScore(issues);

  return {
    totalProjects: projects.length,
    totalWebsites: websites.length,
    totalAudits: audits.length,
    totalIssues: issues.length,
    criticalIssues,
    pendingIssues,
    resolvedIssues,
    accessibilityScore: score,
  };
};

export const buildSeverityReport = (issues) => {
  return SEVERITY_LEVELS.map((severity) => ({
    name: severity,
    count: issues.filter((i) => i.severity === severity).length,
    open: issues.filter((i) => i.severity === severity && PENDING_STATUSES.has(i.status)).length,
    resolved: issues.filter((i) => i.severity === severity && RESOLVED_STATUSES.has(i.status)).length,
  }));
};

export const buildStatusComparisonReport = (issues) => {
  const resolved = issues.filter((i) => RESOLVED_STATUSES.has(i.status)).length;
  const pending = issues.filter((i) => PENDING_STATUSES.has(i.status)).length;
  const rejected = issues.filter((i) => i.status === 'Rejected').length;
  return [
    { name: 'Resolved (Fixed/Verified)', value: resolved, color: '#059669' },
    { name: 'Pending (Open/Assigned/In Progress)', value: pending, color: '#7C3AED' },
    { name: 'Rejected', value: rejected, color: '#94A3B8' },
  ].filter((item) => item.value > 0);
};

export const buildWebsiteReport = (websites, projects, issues) => {
  return websites.map((site) => {
    const siteIssues = issues.filter((i) => i.websiteId === site.id);
    const project = projects.find((p) => p.id === site.projectId);
    const critical = siteIssues.filter((i) => i.severity === 'Critical').length;
    const pending = siteIssues.filter((i) => PENDING_STATUSES.has(i.status)).length;
    const resolved = siteIssues.filter((i) => RESOLVED_STATUSES.has(i.status)).length;
    const score = calculateAccessibilityScore(siteIssues);
    return {
      id: site.id,
      name: site.name,
      url: site.url,
      projectName: project?.name || 'Unassigned',
      totalIssues: siteIssues.length,
      critical,
      pending,
      resolved,
      score,
      lastAudited: site.lastAudited || 'Never',
    };
  });
};

export const buildMonthlyAuditReport = (audits, issues) => {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthMap = {
    '07': 'Jul',
    '08': 'Aug',
    '09': 'Sep',
    '10': 'Oct',
    '11': 'Nov',
    '12': 'Dec',
  };

  return months.map((label) => {
    const auditsCount = audits.filter((a) => monthMap[a.date?.slice(5, 7)] === label).length;
    const issuesLogged = issues.filter((i) => monthMap[i.createdAt?.slice(5, 7)] === label).length;
    const issuesResolved = issues.filter(
      (i) =>
        RESOLVED_STATUSES.has(i.status) &&
        monthMap[(i.updatedAt || i.createdAt)?.slice(5, 7)] === label
    ).length;

    return {
      month: label,
      audits: auditsCount,
      issuesLogged,
      issuesResolved,
    };
  });
};

export const buildCategoryReport = (issues) => {
  const map = {};
  issues.forEach((issue) => {
    map[issue.category] = (map[issue.category] || 0) + 1;
  });
  return Object.entries(map)
    .map(([category, count]) => ({
      category: category.length > 22 ? `${category.slice(0, 22)}...` : category,
      fullCategory: category,
      count,
    }))
    .sort((a, b) => b.count - a.count);
};
