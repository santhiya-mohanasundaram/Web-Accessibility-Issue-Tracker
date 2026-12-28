import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Globe,
  ClipboardCheck,
  Bug,
  AlertOctagon,
  Clock,
  CheckCircle2,
  Gauge,
  ArrowRight,
  Plus,
  Sparkles,
  Check,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/StatCard';
import { SeverityBadge, StatusBadge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import {
  computeDashboardMetrics,
  buildSeverityReport,
  buildStatusComparisonReport,
  buildMonthlyAuditReport,
  buildCategoryReport,
} from '../services/metricsService';

const SEVERITY_COLORS = {
  Critical: '#DC2626',
  High: '#EA580C',
  Medium: '#D97706',
  Low: '#2563EB',
};

export function DashboardPage() {
  const { data } = useAppData();
  const { user } = useAuth();

  const metrics = computeDashboardMetrics(data);
  const isFirstTimeUser =
    data.projects.length === 0 &&
    data.websites.length === 0 &&
    data.audits.length === 0 &&
    data.issues.length === 0;

  const onboardingSteps = [
    {
      num: 1,
      title: 'Create a Project',
      desc: 'Group related web pages and set your target WCAG standard.',
      to: '/projects',
      done: data.projects.length > 0,
    },
    {
      num: 2,
      title: 'Register a Website',
      desc: 'Enter your URL or pick from one of the 4 demo websites.',
      to: '/websites/new',
      done: data.websites.length > 0,
    },
    {
      num: 3,
      title: 'Start Manual Audit',
      desc: 'Evaluate 8 accessibility categories with our guided checklist.',
      to: '/checklist',
      done: data.audits.length > 0 || Object.keys(data.checklistResults).length > 0,
    },
    {
      num: 4,
      title: 'Manage Issues',
      desc: 'Log defects, set severity, assign fixes, and track comments.',
      to: '/issues',
      done: data.issues.length > 0,
    },
    {
      num: 5,
      title: 'View Reports',
      desc: 'Analyze accessibility scores and export CSV reports.',
      to: '/reports',
      done: false,
    },
  ];

  // First-time user view: NO fake statistics or dummy records
  if (isFirstTimeUser) {
    return (
      <div>
        <section className="onboarding-hero" aria-label="First-time user welcome">
          <span className="onboarding-badge">
            <Sparkles size={14} /> Getting Started Guide
          </span>
          <h2>Welcome to Web Accessibility Issue Tracker</h2>
          <p>
            Hello <strong>{user?.name}</strong>! Your personal workspace is ready and completely
            isolated in your browser. Follow these simple steps to create your first project,
            register a website URL (or try a demo website), and begin manual WCAG auditing.
          </p>

          <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
            <Link to="/projects" className="btn btn-primary">
              Get Started <ArrowRight size={16} />
            </Link>
            <Link to="/websites/new" className="btn btn-secondary">
              <Plus size={16} /> Add Your First Website
            </Link>
          </div>

          <div className="onboarding-steps-grid">
            {onboardingSteps.map((step) => (
              <Link
                key={step.num}
                to={step.to}
                className={`onboarding-step-card ${step.done ? 'completed' : ''}`}
              >
                <div className="onboarding-step-num">
                  {step.done ? <Check size={14} /> : step.num}
                </div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <div className="settings-grid">
          <div className="card">
            <EmptyState
              icon={FolderKanban}
              title="No projects yet"
              description="Create your first website project to organize your audits and accessibility goals."
              action={
                <Link to="/projects" className="btn btn-primary btn-sm">
                  <Plus size={15} /> Create First Project
                </Link>
              }
            />
          </div>

          <div className="card">
            <EmptyState
              icon={Globe}
              title="No websites registered"
              description="Register your own website URL or choose from W3C Accessibility, GOV.UK, Mozilla, or Example Website."
              action={
                <Link to="/websites/new" className="btn btn-primary btn-sm">
                  <Plus size={15} /> Add Your First Website
                </Link>
              }
            />
          </div>
        </div>
      </div>
    );
  }

  const severityData = buildSeverityReport(data.issues);
  const statusData = buildStatusComparisonReport(data.issues);
  const monthlyData = buildMonthlyAuditReport(data.audits, data.issues);
  const categoryData = buildCategoryReport(data.issues).slice(0, 6);
  const recentIssues = data.issues.slice(0, 5);
  const hasIssues = data.issues.length > 0;

  const scoreTone =
    metrics.accessibilityScore >= 80
      ? 'Strong Compliance'
      : metrics.accessibilityScore >= 55
      ? 'Needs Attention'
      : 'Action Required';

  return (
    <div>
      {data.websites.length === 0 && (
        <div className="alert alert-info" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <span>
            Great start! Your project is ready. Next step: register your first website URL or pick a demo website.
          </span>
          <Link to="/websites/new" className="btn btn-primary btn-sm">
            <Plus size={14} /> Add Your First Website
          </Link>
        </div>
      )}

      <section className="score-banner" aria-label="Accessibility score summary">
        <div>
          <h2>Welcome back, {user?.name?.split(' ')[0]}</h2>
          <p>
            Signed in as <strong>{user?.role}</strong>. Track WCAG manual audits, prioritize
            critical accessibility defects, and export compliance reports anytime.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <Link to="/websites/new" className="btn btn-primary">
              <Plus size={15} /> Register Website
            </Link>
            <Link
              to="/issues"
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                borderColor: 'rgba(56,189,248,0.5)',
              }}
            >
              Manage Issues <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="score-ring">
          <div>
            <div className="score-ring-number">
              {hasIssues ? `${metrics.accessibilityScore}%` : '—'}
            </div>
          </div>
          <div>
            <div className="score-ring-label">Accessibility Score</div>
            <div className="score-ring-sub">
              {hasIssues ? scoreTone : 'Log issues after audit'}
            </div>
          </div>
        </div>
      </section>

      <section className="stat-grid" aria-label="Key accessibility metrics">
        <StatCard
          label="Total Projects"
          value={metrics.totalProjects}
          hint="Active compliance initiatives"
          icon={FolderKanban}
          color="purple"
        />
        <StatCard
          label="Total Websites"
          value={metrics.totalWebsites}
          hint="Registered target URLs"
          icon={Globe}
          color="indigo"
        />
        <StatCard
          label="Total Audits"
          value={metrics.totalAudits}
          hint="Manual WCAG sessions"
          icon={ClipboardCheck}
          color="blue"
        />
        <StatCard
          label="Total Issues"
          value={metrics.totalIssues}
          hint="Logged across all projects"
          icon={Bug}
          color="purple"
        />
        <StatCard
          label="Critical Issues"
          value={metrics.criticalIssues}
          hint="Unresolved high-impact blockers"
          icon={AlertOctagon}
          color="red"
        />
        <StatCard
          label="Pending Issues"
          value={metrics.pendingIssues}
          hint="Open, assigned, or in progress"
          icon={Clock}
          color="orange"
        />
        <StatCard
          label="Resolved Issues"
          value={metrics.resolvedIssues}
          hint="Fixed and verified defects"
          icon={CheckCircle2}
          color="green"
        />
        <StatCard
          label="Accessibility Score"
          value={hasIssues ? `${metrics.accessibilityScore}%` : '—'}
          hint={hasIssues ? scoreTone : 'Awaiting audit findings'}
          icon={Gauge}
          color="indigo"
        />
      </section>

      {hasIssues ? (
        <>
          <section className="charts-grid" aria-label="Analytics charts">
            <div className="card">
              <div className="card-header">
                <div>
                  <h3>Issues by Severity</h3>
                  <p>Distribution across Critical, High, Medium, and Low levels</p>
                </div>
              </div>
              <div className="card-body">
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={severityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="name" tick={{ fill: '#334155', fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fill: '#334155', fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="count" name="Total Issues" radius={[6, 6, 0, 0]}>
                        {severityData.map((entry) => (
                          <Cell key={entry.name} fill={SEVERITY_COLORS[entry.name] || '#6D4AFF'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <h3>Resolved vs Pending</h3>
                  <p>Current remediation progress across all issues</p>
                </div>
              </div>
              <div className="card-body">
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={62}
                        outerRadius={96}
                        paddingAngle={3}
                      >
                        {statusData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <h3>Monthly Audit &amp; Issue Trend</h3>
                  <p>Audits completed vs issues logged and resolved</p>
                </div>
              </div>
              <div className="card-body">
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="month" tick={{ fill: '#334155', fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fill: '#334155', fontSize: 12 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Line type="monotone" dataKey="audits" name="Audits" stroke="#38BDF8" strokeWidth={2.5} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="issuesLogged" name="Logged" stroke="#DC2626" strokeWidth={2.5} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="issuesResolved" name="Resolved" stroke="#059669" strokeWidth={2.5} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div>
                  <h3>Top Issue Categories</h3>
                  <p>Most frequent manual accessibility findings</p>
                </div>
              </div>
              <div className="card-body">
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical" margin={{ left: 10, right: 16 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis type="number" allowDecimals={false} tick={{ fill: '#334155', fontSize: 12 }} />
                      <YAxis type="category" dataKey="category" width={145} tick={{ fill: '#334155', fontSize: 11.5 }} />
                      <Tooltip />
                      <Bar dataKey="count" name="Issues" fill="#6D4AFF" radius={[0, 6, 6, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>

          <section className="card" style={{ marginTop: 20 }}>
            <div className="card-header">
              <div>
                <h3>Recent Accessibility Issues</h3>
                <p>Latest defects logged in your workspace</p>
              </div>
              <Link to="/issues" className="btn btn-secondary btn-sm">
                View All Issues
              </Link>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Issue Title</th>
                    <th>Category</th>
                    <th>Severity</th>
                    <th>Status</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {recentIssues.map((issue) => (
                    <tr key={issue.id}>
                      <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{issue.id}</td>
                      <td style={{ fontWeight: 600 }}>{issue.title}</td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{issue.category}</td>
                      <td>
                        <SeverityBadge severity={issue.severity} />
                      </td>
                      <td>
                        <StatusBadge status={issue.status} />
                      </td>
                      <td style={{ color: 'var(--color-text-muted)' }}>{issue.updatedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        <div className="card" style={{ marginTop: 20 }}>
          <EmptyState
            icon={BarChart3}
            title="No accessibility issues logged yet"
            description="Charts and reports will populate automatically as soon as you complete a manual audit and log accessibility issues."
            action={
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/checklist" className="btn btn-secondary btn-sm">
                  Start Manual Audit
                </Link>
                <Link to="/issues" className="btn btn-primary btn-sm">
                  Log First Issue
                </Link>
              </div>
            }
          />
        </div>
      )}
    </div>
  );
}
