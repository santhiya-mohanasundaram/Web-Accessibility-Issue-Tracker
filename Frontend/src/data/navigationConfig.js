export const NAVIGATION_GROUPS = [
  { label: 'Overview', items: [{ label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' }] },
  {
    label: 'Workspace',
    items: [
      { label: 'Projects', path: '/projects', icon: 'FolderKanban' },
      { label: 'Websites', path: '/websites', icon: 'Globe' },
    ],
  },
  {
    label: 'Auditing & Issues',
    items: [
      { label: 'Manual Audits', path: '/audits', icon: 'ClipboardCheck' },
      { label: 'Checklist', path: '/checklist', icon: 'ListChecks' },
      { label: 'Issues', path: '/issues', icon: 'Bug', badgeKey: 'openIssues' },
      { label: 'Fix Verification', path: '/verification', icon: 'ShieldCheck', badgeKey: 'pendingFixes' },
    ],
  },
  { label: 'Analytics', items: [{ label: 'Reports', path: '/reports', icon: 'BarChart3' }] },
  {
    label: 'Account',
    items: [
      { label: 'Team & Roles', path: '/users', icon: 'Users', permission: 'canManageUsers' },
      { label: 'Profile', path: '/profile', icon: 'UserCircle' },
      { label: 'Settings', path: '/settings', icon: 'Settings' },
    ],
  },
];
