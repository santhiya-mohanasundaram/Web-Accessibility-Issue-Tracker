import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { storageService, createEmptyWorkspace } from '../services/storageService';

const AppDataContext = createContext(null);

const todayStr = () => new Date().toISOString().slice(0, 10);
const makeId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export function AppDataProvider({ children }) {
  const [users, setUsers] = useState(() => storageService.loadUsers());
  const [activeUserId, setActiveUserId] = useState(() => {
    const sess = storageService.loadSession();
    return sess?.userId || null;
  });
  const [workspace, setWorkspace] = useState(() => {
    const sess = storageService.loadSession();
    return sess?.userId
      ? storageService.loadWorkspace(sess.userId)
      : createEmptyWorkspace();
  });

  // Persist user accounts registry
  useEffect(() => {
    storageService.saveUsers(users);
  }, [users]);

  // Persist active user's isolated workspace
  useEffect(() => {
    if (activeUserId) {
      storageService.saveWorkspace(activeUserId, workspace);
    }
  }, [activeUserId, workspace]);

  const switchUserWorkspace = useCallback((userId) => {
    setActiveUserId(userId || null);
    if (userId) {
      setWorkspace(storageService.loadWorkspace(userId));
    } else {
      setWorkspace(createEmptyWorkspace());
    }
  }, []);

  const resetDemoData = useCallback(() => {
    const result = storageService.resetWorkspace(activeUserId);
    setUsers(result.users);
    setWorkspace(result.workspace);
    return { users: result.users, ...result.workspace };
  }, [activeUserId]);

  // Users
  const addUser = useCallback((user) => {
    const newUser = {
      ...user,
      id: makeId('usr'),
      joinedAt: todayStr(),
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  }, []);

  const updateUser = useCallback((userId, patch) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...patch } : u)));
  }, []);

  // Projects
  const addProject = useCallback((project) => {
    const newProject = { ...project, id: makeId('proj'), createdAt: todayStr() };
    setWorkspace((prev) => ({ ...prev, projects: [newProject, ...prev.projects] }));
    return newProject;
  }, []);

  const updateProject = useCallback((id, patch) => {
    setWorkspace((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  }, []);

  const deleteProject = useCallback((id) => {
    setWorkspace((prev) => {
      const removedWebIds = new Set(
        prev.websites.filter((w) => w.projectId === id).map((w) => w.id)
      );
      const nextChecklists = { ...prev.checklistResults };
      removedWebIds.forEach((wid) => delete nextChecklists[wid]);
      return {
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
        websites: prev.websites.filter((w) => w.projectId !== id),
        audits: prev.audits.filter((a) => a.projectId !== id),
        issues: prev.issues.filter((i) => i.projectId !== id),
        checklistResults: nextChecklists,
      };
    });
  }, []);

  // Websites
  const addWebsite = useCallback((website) => {
    const newWebsite = {
      ...website,
      id: makeId('web'),
      createdAt: todayStr(),
      lastAudited: '',
    };
    setWorkspace((prev) => ({ ...prev, websites: [newWebsite, ...prev.websites] }));
    return newWebsite;
  }, []);

  const updateWebsite = useCallback((id, patch) => {
    setWorkspace((prev) => ({
      ...prev,
      websites: prev.websites.map((w) => (w.id === id ? { ...w, ...patch } : w)),
    }));
  }, []);

  const deleteWebsite = useCallback((id) => {
    setWorkspace((prev) => {
      const nextChecklists = { ...prev.checklistResults };
      delete nextChecklists[id];
      return {
        ...prev,
        websites: prev.websites.filter((w) => w.id !== id),
        audits: prev.audits.filter((a) => a.websiteId !== id),
        issues: prev.issues.filter((i) => i.websiteId !== id),
        checklistResults: nextChecklists,
      };
    });
  }, []);

  // Audits
  const addAudit = useCallback((audit) => {
    const newAudit = { ...audit, id: makeId('aud'), date: audit.date || todayStr() };
    setWorkspace((prev) => ({
      ...prev,
      audits: [newAudit, ...prev.audits],
      websites: prev.websites.map((w) =>
        w.id === newAudit.websiteId ? { ...w, lastAudited: newAudit.date } : w
      ),
    }));
    return newAudit;
  }, []);

  const updateAudit = useCallback((id, patch) => {
    setWorkspace((prev) => ({
      ...prev,
      audits: prev.audits.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  }, []);

  const deleteAudit = useCallback((id) => {
    setWorkspace((prev) => ({
      ...prev,
      audits: prev.audits.filter((a) => a.id !== id),
    }));
  }, []);

  // Checklist results (keyed by websiteId -> itemId -> status)
  const setChecklistItemStatus = useCallback((websiteId, itemId, status) => {
    setWorkspace((prev) => ({
      ...prev,
      checklistResults: {
        ...prev.checklistResults,
        [websiteId]: {
          ...(prev.checklistResults[websiteId] || {}),
          [itemId]: status,
        },
      },
    }));
  }, []);

  // Issues
  const addIssue = useCallback((issue) => {
    setWorkspace((prev) => {
      const nextNum =
        prev.issues.reduce((max, item) => {
          const parsed = parseInt(String(item.id).replace(/\D/g, ''), 10);
          return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
        }, 100) + 1;

      const newIssue = {
        ...issue,
        id: `ISS-${nextNum}`,
        createdAt: todayStr(),
        updatedAt: todayStr(),
        comments: [],
      };
      return { ...prev, issues: [newIssue, ...prev.issues] };
    });
  }, []);

  const updateIssue = useCallback((id, patch) => {
    setWorkspace((prev) => ({
      ...prev,
      issues: prev.issues.map((i) =>
        i.id === id ? { ...i, ...patch, updatedAt: todayStr() } : i
      ),
    }));
  }, []);

  const deleteIssue = useCallback((id) => {
    setWorkspace((prev) => ({
      ...prev,
      issues: prev.issues.filter((i) => i.id !== id),
      verifications: prev.verifications.filter((v) => v.issueId !== id),
    }));
  }, []);

  const addIssueComment = useCallback((issueId, comment) => {
    const newComment = {
      id: makeId('cmt'),
      ...comment,
      createdAt: new Date().toISOString(),
    };
    setWorkspace((prev) => ({
      ...prev,
      issues: prev.issues.map((i) =>
        i.id === issueId
          ? {
              ...i,
              updatedAt: todayStr(),
              comments: [...(i.comments || []), newComment],
            }
          : i
      ),
    }));
  }, []);

  // Verification records
  const addVerification = useCallback((record) => {
    const newRecord = {
      id: makeId('ver'),
      ...record,
      verifiedAt: todayStr(),
    };
    setWorkspace((prev) => ({
      ...prev,
      verifications: [newRecord, ...prev.verifications],
      issues: prev.issues.map((i) =>
        i.id === record.issueId
          ? { ...i, status: record.status, updatedAt: todayStr() }
          : i
      ),
    }));
    return newRecord;
  }, []);

  // Combine users + active user's isolated workspace into `data` for backwards compatibility
  // Non-demo users only see themselves in `users` (preventing exposing other users' info)
  const visibleUsers = useMemo(() => {
    if (!activeUserId) return users;
    if (storageService.isDemoUser(activeUserId)) {
      return users.filter((u) => storageService.isDemoUser(u.id));
    }
    return users.filter((u) => u.id === activeUserId);
  }, [users, activeUserId]);

  const data = useMemo(
    () => ({
      users: visibleUsers,
      ...workspace,
    }),
    [visibleUsers, workspace]
  );

  return (
    <AppDataContext.Provider
      value={{
        data,
        allUsers: users,
        activeUserId,
        switchUserWorkspace,
        resetDemoData,
        addUser,
        updateUser,
        addProject,
        updateProject,
        deleteProject,
        addWebsite,
        updateWebsite,
        deleteWebsite,
        addAudit,
        updateAudit,
        deleteAudit,
        setChecklistItemStatus,
        addIssue,
        updateIssue,
        deleteIssue,
        addIssueComment,
        addVerification,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
};
