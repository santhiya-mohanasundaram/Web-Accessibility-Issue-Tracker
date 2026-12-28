import { useAuth } from '../context/AuthContext';

export function RoleGate({ permission, fallback = null, children }) {
  const { can } = useAuth();
  if (permission && !can(permission)) {
    return fallback;
  }
  return children;
}
