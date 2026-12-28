import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { storageService } from '../services/storageService';
import { useAppData } from './AppDataContext';
import { hasPermission } from '../data/roles';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { allUsers, addUser, updateUser, switchUserWorkspace } = useAppData();
  const [session, setSession] = useState(() => storageService.loadSession());

  const currentUser = useMemo(() => {
    if (!session?.userId) return null;
    return allUsers.find((u) => u.id === session.userId) || null;
  }, [session, allUsers]);

  const login = useCallback(
    (email, password) => {
      const normalized = email.trim().toLowerCase();
      const matched = allUsers.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password
      );
      if (!matched) {
        return { success: false, error: 'Invalid email or password. Please check your credentials and try again.' };
      }
      const nextSession = { userId: matched.id, loggedInAt: new Date().toISOString() };
      storageService.saveSession(nextSession);
      switchUserWorkspace(matched.id);
      setSession(nextSession);
      return { success: true, user: matched };
    },
    [allUsers, switchUserWorkspace]
  );

  const register = useCallback(
    ({ name, email, password, role, jobTitle, department }) => {
      const normalized = email.trim().toLowerCase();
      const exists = allUsers.some((u) => u.email.toLowerCase() === normalized);
      if (exists) {
        return { success: false, error: 'An account with this email already exists.' };
      }
      const created = addUser({
        name: name.trim(),
        email: normalized,
        password,
        role,
        jobTitle: jobTitle?.trim() || role,
        department: department?.trim() || 'General',
        bio: '',
      });
      const nextSession = { userId: created.id, loggedInAt: new Date().toISOString() };
      storageService.saveSession(nextSession);
      // Newly registered users always start with an isolated, empty workspace
      switchUserWorkspace(created.id);
      setSession(nextSession);
      return { success: true, user: created };
    },
    [allUsers, addUser, switchUserWorkspace]
  );

  const logout = useCallback(() => {
    storageService.clearSession();
    switchUserWorkspace(null);
    setSession(null);
  }, [switchUserWorkspace]);

  const updateProfile = useCallback(
    (patch) => {
      if (!currentUser) return;
      updateUser(currentUser.id, patch);
    },
    [currentUser, updateUser]
  );

  // In a newly registered user's own isolated workspace, allow full end-to-end
  // workflow permissions so beginners can complete onboarding seamlessly.
  // Built-in demo accounts keep their strict role-based permission matrix.
  const can = useCallback(
    (permission) => {
      if (!currentUser) return false;
      if (!storageService.isDemoUser(currentUser.id)) {
        if (permission === 'canManageUsers') {
          return currentUser.role === 'Admin';
        }
        return true;
      }
      return hasPermission(currentUser.role, permission);
    },
    [currentUser]
  );

  const syncSessionAfterReset = useCallback(
    (freshData) => {
      if (!freshData?.users?.length) return;
      setSession((prev) => {
        if (prev && freshData.users.some((u) => u.id === prev.userId)) return prev;
        const next = { userId: freshData.users[0].id, loggedInAt: new Date().toISOString() };
        storageService.saveSession(next);
        switchUserWorkspace(next.userId);
        return next;
      });
    },
    [switchUserWorkspace]
  );

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        isAuthenticated: Boolean(currentUser),
        isNewAccount: currentUser ? !storageService.isDemoUser(currentUser.id) : false,
        login,
        register,
        logout,
        updateProfile,
        can,
        syncSessionAfterReset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
