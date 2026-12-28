export function getScoreGrade(score) {
  if (score >= 90) return { grade: 'A', label: 'WCAG Ready', color: '#059669' };
  if (score >= 80) return { grade: 'B', label: 'Strong Compliance', color: '#059669' };
  if (score >= 65) return { grade: 'C', label: 'Good Progress', color: '#38BDF8' };
  if (score >= 50) return { grade: 'D', label: 'Needs Attention', color: '#D97706' };
  return { grade: 'F', label: 'Action Required', color: '#DC2626' };
}

export function getResolutionRate(resolvedCount, totalCount) {
  if (!totalCount || totalCount <= 0) return 0;
  return Math.round((resolvedCount / totalCount) * 100);
}
