export const CHECKLIST_STATUSES = [
  'Passed',
  'Failed',
  'Needs Review',
  'Not Applicable',
];

export const CHECKLIST_CATEGORIES = [
  {
    id: 'cat-images',
    name: 'Missing image descriptions',
    wcag: 'WCAG 1.1.1 (A)',
    description: 'Ensure all informative images have meaningful alt text and decorative images use empty alt attributes.',
    items: [
      { id: 'chk-img-1', criterion: 'Informative images include concise, descriptive alt text', wcag: '1.1.1' },
      { id: 'chk-img-2', criterion: 'Decorative images use alt="" or CSS background images', wcag: '1.1.1' },
      { id: 'chk-img-3', criterion: 'Complex charts/infographics provide long text summaries', wcag: '1.1.1' },
    ],
  },
  {
    id: 'cat-contrast',
    name: 'Insufficient colour contrast',
    wcag: 'WCAG 1.4.3 / 1.4.11 (AA)',
    description: 'Verify text, icons, borders, and focus indicators meet minimum contrast ratios against their backgrounds.',
    items: [
      { id: 'chk-con-1', criterion: 'Normal body text meets at least 4.5:1 contrast ratio', wcag: '1.4.3' },
      { id: 'chk-con-2', criterion: 'Large text (18pt+/14pt bold) meets at least 3:1 ratio', wcag: '1.4.3' },
      { id: 'chk-con-3', criterion: 'Buttons, inputs, and icons meet 3:1 non-text contrast', wcag: '1.4.11' },
    ],
  },
  {
    id: 'cat-forms',
    name: 'Missing form labels',
    wcag: 'WCAG 1.3.1 / 3.3.2 (A)',
    description: 'Every form control must have a programmatically associated label and accessible error messages.',
    items: [
      { id: 'chk-frm-1', criterion: 'Every input, select, and textarea has a linked label', wcag: '3.3.2' },
      { id: 'chk-frm-2', criterion: 'Required fields are clearly indicated visually and in ARIA', wcag: '3.3.2' },
      { id: 'chk-frm-3', criterion: 'Validation errors identify the field and suggest a fix', wcag: '3.3.1' },
    ],
  },
  {
    id: 'cat-keyboard',
    name: 'Keyboard navigation problems',
    wcag: 'WCAG 2.1.1 / 2.4.7 (A/AA)',
    description: 'All interactive functionality must work with keyboard alone, with logical tab order and visible focus.',
    items: [
      { id: 'chk-key-1', criterion: 'All interactive controls are reachable via Tab key', wcag: '2.1.1' },
      { id: 'chk-key-2', criterion: 'Focus order follows a logical reading sequence', wcag: '2.4.3' },
      { id: 'chk-key-3', criterion: 'Visible focus indicator is never removed or obscured', wcag: '2.4.7' },
      { id: 'chk-key-4', criterion: 'Modals and drawers trap focus and close with Escape', wcag: '2.1.2' },
    ],
  },
  {
    id: 'cat-headings',
    name: 'Heading structure problems',
    wcag: 'WCAG 1.3.1 / 2.4.6 (A/AA)',
    description: 'Headings must form a logical hierarchy without skipping levels arbitrarily or using headings only for styling.',
    items: [
      { id: 'chk-hdg-1', criterion: 'Each page has one primary H1 matching the page topic', wcag: '2.4.6' },
      { id: 'chk-hdg-2', criterion: 'Heading levels nest logically (H1 -> H2 -> H3)', wcag: '1.3.1' },
      { id: 'chk-hdg-3', criterion: 'Headings accurately describe the following content section', wcag: '2.4.6' },
    ],
  },
  {
    id: 'cat-links',
    name: 'Missing link descriptions',
    wcag: 'WCAG 2.4.4 (A)',
    description: 'Links should clearly explain their destination without vague phrases like "click here" or empty icon links.',
    items: [
      { id: 'chk-lnk-1', criterion: 'Link text makes sense out of context', wcag: '2.4.4' },
      { id: 'chk-lnk-2', criterion: 'Icon-only links include aria-label or sr-only text', wcag: '4.1.2' },
      { id: 'chk-lnk-3', criterion: 'Links opening new tabs warn users appropriately', wcag: '3.2.5' },
    ],
  },
  {
    id: 'cat-screen-reader',
    name: 'Screen reader compatibility',
    wcag: 'WCAG 4.1.2 / 4.1.3 (A/AA)',
    description: 'Ensure semantic HTML, proper ARIA roles/states, language attributes, and live region announcements.',
    items: [
      { id: 'chk-sr-1', criterion: 'HTML document includes a valid lang attribute', wcag: '3.1.1' },
      { id: 'chk-sr-2', criterion: 'Dynamic status updates use aria-live regions', wcag: '4.1.3' },
      { id: 'chk-sr-3', criterion: 'Custom widgets expose accurate ARIA roles and states', wcag: '4.1.2' },
    ],
  },
  {
    id: 'cat-navigation',
    name: 'Navigation difficulties',
    wcag: 'WCAG 2.4.1 / 2.4.5 (A/AA)',
    description: 'Provide consistent navigation, skip links, landmark regions, and clear active page indicators.',
    items: [
      { id: 'chk-nav-1', criterion: 'Skip-to-main-content link is available on focus', wcag: '2.4.1' },
      { id: 'chk-nav-2', criterion: 'Semantic landmarks (header, nav, main, footer) are used', wcag: '1.3.1' },
      { id: 'chk-nav-3', criterion: 'Current page/route is indicated with aria-current', wcag: '2.4.8' },
    ],
  },
];

export const SEVERITY_LEVELS = ['Critical', 'High', 'Medium', 'Low'];

export const ISSUE_STATUSES = [
  'Open',
  'Assigned',
  'In Progress',
  'Fixed',
  'Verified',
  'Rejected',
];
