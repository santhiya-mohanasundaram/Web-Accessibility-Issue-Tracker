import { calculateAccessibilityScore } from './metricsService';

export function buildExecutiveSummary({ projects = [], websites = [], audits = [], issues = [] }) {
  const score = calculateAccessibilityScore(issues);
  const criticalOpen = issues.filter(
    (i) => i.severity === 'Critical' && !['Verified', 'Rejected'].includes(i.status)
  ).length;
  const resolved = issues.filter((i) => ['Fixed', 'Verified'].includes(i.status)).length;
  const resolutionRate = issues.length > 0 ? Math.round((resolved / issues.length) * 100) : 0;

  return {
    generatedAt: new Date().toISOString().slice(0, 10),
    totals: {
      projects: projects.length,
      websites: websites.length,
      audits: audits.length,
      issues: issues.length,
    },
    score,
    criticalOpen,
    resolved,
    resolutionRate,
  };
}
