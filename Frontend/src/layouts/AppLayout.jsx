import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Accessibility,
  LayoutDashboard,
  FolderKanban,
  Globe,
  ClipboardCheck,
  ListChecks,
  Bug,
  ShieldCheck,
  BarChart3,
  Users,
  UserCircle,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';

const PAGE_TITLES = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview of accessibility health and audit progress' },
  '/projects': { title: 'Projects', subtitle: 'Manage website accessibility projects' },
  '/websites': { title: 'Websites', subtitle: 'Register and monitor target website URLs' },
  '/websites/new': { title: 'Add Website', subtitle: 'Register your own URL or select a demo website' },
  '/audits': { title: 'Manual Audits', subtitle: 'Schedule and track manual WCAG audit sessions' },
  '/checklist': { title: 'Accessibility Checklist', subtitle: 'Interactive 8-category WCAG manual evaluation' },
  '/issues': { title: 'Issues', subtitle: 'Classify, assign, and resolve accessibility defects' },
  '/verification': { title: 'Fix Verification', subtitle: 'Verify resolved issues before closing' },
  '/reports': { title: 'Reports & Analytics', subtitle: 'Compliance metrics and CSV exports' },
  '/users': { title: 'Team & Roles', subtitle: 'View workspace members and role permissions' },
  '/profile': { title: 'User Profile', subtitle: 'Manage your personal profile and role details' },
  '/settings': { title: 'Settings', subtitle: 'LocalStorage status and demo data management' },
};

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'U';

export function AppLayout() {
  const { user, logout, can } = useAuth();
  const { data } = useAppData();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openIssueCount = data.issues.filter((i) =>
    ['Open', 'Assigned', 'In Progress'].includes(i.status)
  ).length;

  const fixedAwaitingVerify = data.issues.filter((i) => i.status === 'Fixed').length;

  const pageMeta = PAGE_TITLES[location.pathname] || {
    title: 'Web-Accessibility-Issue-Tracker',
    subtitle: 'WCAG compliance workspace',
  };

  const handleLogout = () => {
    logout();
    showToast('Signed out successfully.', 'info');
    navigate('/login');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <Accessibility size={20} />
          </div>
          <div className="sidebar-brand-text">
            <h2>A11y Issue Tracker</h2>
            <span>Frontend Compliance Suite</span>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Overview</div>
          <NavLink to="/dashboard" className="nav-link" onClick={closeSidebar}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <div className="sidebar-section-label">Workspace</div>
          <NavLink to="/projects" className="nav-link" onClick={closeSidebar}>
            <FolderKanban size={18} />
            <span>Projects</span>
          </NavLink>
          <NavLink to="/websites" className="nav-link" onClick={closeSidebar}>
            <Globe size={18} />
            <span>Websites</span>
          </NavLink>

          <div className="sidebar-section-label">Auditing &amp; Issues</div>
          <NavLink to="/audits" className="nav-link" onClick={closeSidebar}>
            <ClipboardCheck size={18} />
            <span>Manual Audits</span>
          </NavLink>
          <NavLink to="/checklist" className="nav-link" onClick={closeSidebar}>
            <ListChecks size={18} />
            <span>Checklist</span>
          </NavLink>
          <NavLink to="/issues" className="nav-link" onClick={closeSidebar}>
            <Bug size={18} />
            <span>Issues</span>
            {openIssueCount > 0 && <span className="nav-link-badge">{openIssueCount}</span>}
          </NavLink>
          <NavLink to="/verification" className="nav-link" onClick={closeSidebar}>
            <ShieldCheck size={18} />
            <span>Fix Verification</span>
            {fixedAwaitingVerify > 0 && (
              <span className="nav-link-badge">{fixedAwaitingVerify}</span>
            )}
          </NavLink>

          <div className="sidebar-section-label">Analytics</div>
          <NavLink to="/reports" className="nav-link" onClick={closeSidebar}>
            <BarChart3 size={18} />
            <span>Reports</span>
          </NavLink>

          <div className="sidebar-section-label">Account</div>
          {can('canManageUsers') && (
            <NavLink to="/users" className="nav-link" onClick={closeSidebar}>
              <Users size={18} />
              <span>Team &amp; Roles</span>
            </NavLink>
          )}
          <NavLink to="/profile" className="nav-link" onClick={closeSidebar}>
            <UserCircle size={18} />
            <span>Profile</span>
          </NavLink>
          <NavLink to="/settings" className="nav-link" onClick={closeSidebar}>
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-avatar" aria-hidden="true">
            {getInitials(user?.name)}
          </div>
          <div className="sidebar-user-info">
            <div className="name">{user?.name}</div>
            <div className="role">{user?.role}</div>
          </div>
          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <div className="topbar-title">
              <h1>{pageMeta.title}</h1>
              <p>{pageMeta.subtitle}</p>
            </div>
          </div>

          <div className="topbar-right">
            <span className="topbar-role-pill">{user?.role}</span>
            <Link to="/profile" className="topbar-profile-link" aria-label="Go to profile">
              <span className="topbar-avatar">{getInitials(user?.name)}</span>
              <span className="topbar-profile-name">{user?.name}</span>
            </Link>
          </div>
        </header>

        <main id="main-content" className="page-content animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
