import { CHECKLIST_CATEGORIES } from '../data/checklistTemplate';

export function computeChecklistSummary(resultsMap = {}) {
  const counts = {
    Passed: 0,
    Failed: 0,
    'Needs Review': 0,
    'Not Applicable': 0,
  };

  let total = 0;
  CHECKLIST_CATEGORIES.forEach((cat) => {
    cat.items.forEach((item) => {
      total += 1;
      const status = resultsMap[item.id];
      if (status && counts[status] !== undefined) counts[status] += 1;
    });
  });

  const evaluated = counts.Passed + counts.Failed + counts['Needs Review'] + counts['Not Applicable'];
  const applicable = counts.Passed + counts.Failed + counts['Needs Review'];
  const passRate = applicable > 0 ? Math.round((counts.Passed / applicable) * 100) : 0;

  return { ...counts, total, evaluated, applicable, passRate };
}
