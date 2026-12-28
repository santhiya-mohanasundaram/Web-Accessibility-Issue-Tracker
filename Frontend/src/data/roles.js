export const ROLES = {
  ADMIN: 'Admin',
  PROJECT_OWNER: 'Project Owner',
  DEVELOPER: 'Developer',
  AUDITOR: 'Accessibility Auditor',
};

export const ROLE_LIST = [
  ROLES.ADMIN,
  ROLES.PROJECT_OWNER,
  ROLES.DEVELOPER,
  ROLES.AUDITOR,
];

export const ROLE_DESCRIPTIONS = {
  [ROLES.ADMIN]: 'Full platform access, user overview, settings, and demo data reset.',
  [ROLES.PROJECT_OWNER]: 'Manage projects, websites, reports, and assign issues to developers.',
  [ROLES.DEVELOPER]: 'View assigned issues, update fix status, add solutions and comments.',
  [ROLES.AUDITOR]: 'Run manual audits, evaluate checklists, log issues, and verify fixes.',
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: {
    canManageProjects: true,
    canManageWebsites: true,
    canCreateAudits: true,
    canEditChecklist: true,
    canCreateIssues: true,
    canEditIssues: true,
    canDeleteIssues: true,
    canAssignIssues: true,
    canVerifyFixes: true,
    canViewReports: true,
    canManageUsers: true,
    canResetData: true,
  },
  [ROLES.PROJECT_OWNER]: {
    canManageProjects: true,
    canManageWebsites: true,
    canCreateAudits: true,
    canEditChecklist: false,
    canCreateIssues: true,
    canEditIssues: true,
    canDeleteIssues: true,
    canAssignIssues: true,
    canVerifyFixes: false,
    canViewReports: true,
    canManageUsers: false,
    canResetData: false,
  },
  [ROLES.DEVELOPER]: {
    canManageProjects: false,
    canManageWebsites: false,
    canCreateAudits: false,
    canEditChecklist: false,
    canCreateIssues: false,
    canEditIssues: true,
    canDeleteIssues: false,
    canAssignIssues: false,
    canVerifyFixes: false,
    canViewReports: true,
    canManageUsers: false,
    canResetData: false,
  },
  [ROLES.AUDITOR]: {
    canManageProjects: false,
    canManageWebsites: true,
    canCreateAudits: true,
    canEditChecklist: true,
    canCreateIssues: true,
    canEditIssues: true,
    canDeleteIssues: false,
    canAssignIssues: false,
    canVerifyFixes: true,
    canViewReports: true,
    canManageUsers: false,
    canResetData: false,
  },
};

export const hasPermission = (role, permission) => {
  return Boolean(ROLE_PERMISSIONS[role]?.[permission]);
};
