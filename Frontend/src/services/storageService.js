import { createSeedData } from '../data/seedData';

const LEGACY_DATA_KEY = 'a11y_tracker_data_v1';
const USERS_KEY = 'a11y_tracker_users_v1';
const SESSION_KEY = 'a11y_tracker_session_v1';
const DEMO_WORKSPACE_KEY = 'a11y_tracker_workspace_demo_v1';
const USER_WORKSPACE_PREFIX = 'a11y_tracker_workspace_user_';

export const SEEDED_DEMO_USER_IDS = new Set([
  'usr-admin',
  'usr-owner',
  'usr-dev1',
  'usr-dev2',
  'usr-auditor',
]);

const safeParse = (raw, fallback) => {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const createEmptyWorkspace = () => ({
  projects: [],
  websites: [],
  audits: [],
  checklistResults: {},
  issues: [],
  verifications: [],
});

const getWorkspaceKeyForUser = (userId) => {
  if (!userId || SEEDED_DEMO_USER_IDS.has(userId)) {
    return DEMO_WORKSPACE_KEY;
  }
  return `${USER_WORKSPACE_PREFIX}${userId}`;
};

const migrateLegacyIfNeeded = () => {
  const existingUsers = safeParse(localStorage.getItem(USERS_KEY), null);
  if (Array.isArray(existingUsers) && existingUsers.length > 0) return;

  const legacy = safeParse(localStorage.getItem(LEGACY_DATA_KEY), null);
  if (legacy && Array.isArray(legacy.users) && legacy.users.length > 0) {
    localStorage.setItem(USERS_KEY, JSON.stringify(legacy.users));
    const demoWorkspace = {
      projects: legacy.projects || [],
      websites: legacy.websites || [],
      audits: legacy.audits || [],
      checklistResults: legacy.checklistResults || {},
      issues: legacy.issues || [],
      verifications: legacy.verifications || [],
    };
    localStorage.setItem(DEMO_WORKSPACE_KEY, JSON.stringify(demoWorkspace));
    return;
  }

  const seed = createSeedData();
  localStorage.setItem(USERS_KEY, JSON.stringify(seed.users));
  localStorage.setItem(
    DEMO_WORKSPACE_KEY,
    JSON.stringify({
      projects: seed.projects,
      websites: seed.websites,
      audits: seed.audits,
      checklistResults: seed.checklistResults,
      issues: seed.issues,
      verifications: seed.verifications,
    })
  );
};

export const storageService = {
  isDemoUser(userId) {
    return Boolean(userId && SEEDED_DEMO_USER_IDS.has(userId));
  },

  loadUsers() {
    migrateLegacyIfNeeded();
    const users = safeParse(localStorage.getItem(USERS_KEY), null);
    if (!Array.isArray(users) || users.length === 0) {
      const seed = createSeedData();
      localStorage.setItem(USERS_KEY, JSON.stringify(seed.users));
      return seed.users;
    }
    return users;
  },

  saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  loadWorkspace(userId) {
    migrateLegacyIfNeeded();
    const key = getWorkspaceKeyForUser(userId);
    const existing = safeParse(localStorage.getItem(key), null);

    if (existing) {
      return {
        projects: existing.projects || [],
        websites: existing.websites || [],
        audits: existing.audits || [],
        checklistResults: existing.checklistResults || {},
        issues: existing.issues || [],
        verifications: existing.verifications || [],
      };
    }

    if (SEEDED_DEMO_USER_IDS.has(userId)) {
      const seed = createSeedData();
      const ws = {
        projects: seed.projects,
        websites: seed.websites,
        audits: seed.audits,
        checklistResults: seed.checklistResults,
        issues: seed.issues,
        verifications: seed.verifications,
      };
      localStorage.setItem(key, JSON.stringify(ws));
      return ws;
    }

    const empty = createEmptyWorkspace();
    localStorage.setItem(key, JSON.stringify(empty));
    return empty;
  },

  saveWorkspace(userId, workspace) {
    if (!userId) return;
    const key = getWorkspaceKeyForUser(userId);
    localStorage.setItem(key, JSON.stringify(workspace));
  },

  resetWorkspace(userId) {
    const key = getWorkspaceKeyForUser(userId);
    if (!userId || SEEDED_DEMO_USER_IDS.has(userId)) {
      const seed = createSeedData();
      const demoWs = {
        projects: seed.projects,
        websites: seed.websites,
        audits: seed.audits,
        checklistResults: seed.checklistResults,
        issues: seed.issues,
        verifications: seed.verifications,
      };
      localStorage.setItem(DEMO_WORKSPACE_KEY, JSON.stringify(demoWs));
      localStorage.setItem(USERS_KEY, JSON.stringify(seed.users));
      return { users: seed.users, workspace: demoWs };
    }

    const empty = createEmptyWorkspace();
    localStorage.setItem(key, JSON.stringify(empty));
    return { users: this.loadUsers(), workspace: empty };
  },

  loadSession() {
    return safeParse(localStorage.getItem(SESSION_KEY), null);
  },

  saveSession(session) {
    if (session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  },

  clearSession() {
    localStorage.removeItem(SESSION_KEY);
  },

  getStorageStats(userId) {
    let bytes = 0;
    const keys = [USERS_KEY, SESSION_KEY, getWorkspaceKeyForUser(userId)];
    keys.forEach((key) => {
      const val = localStorage.getItem(key);
      if (val) bytes += val.length * 2;
    });
    return {
      bytes,
      kb: (bytes / 1024).toFixed(2),
      workspaceKey: getWorkspaceKeyForUser(userId),
    };
  },
};
