export const SEVERITY_GUIDE = [
  {
    level: 'Critical',
    penalty: 12,
    slaDays: 2,
    color: '#DC2626',
    impact: 'Completely blocks assistive technology or keyboard users from completing a core task.',
  },
  {
    level: 'High',
    penalty: 7,
    slaDays: 5,
    color: '#EA580C',
    impact: 'Creates major difficulty or missing context for core content or navigation.',
  },
  {
    level: 'Medium',
    penalty: 3,
    slaDays: 14,
    color: '#D97706',
    impact: 'Causes moderate friction with a workaround available for most users.',
  },
  {
    level: 'Low',
    penalty: 1,
    slaDays: 30,
    color: '#2563EB',
    impact: 'Minor usability or semantic enhancement that improves overall polish.',
  },
];
