import { Download } from 'lucide-react';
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
import { useToast } from '../context/ToastContext';
import {
  buildWebsiteReport,
  buildSeverityReport,
  buildStatusComparisonReport,
  buildMonthlyAuditReport,
} from '../services/metricsService';
import { exportToCsv } from '../services/csvService';

export function ReportsPage() {
  const { data } = useAppData();
  const { showToast } = useToast();

  const websiteReport = buildWebsiteReport(data.websites, data.projects, data.issues);
  const severityReport = buildSeverityReport(data.issues);
  const statusReport = buildStatusComparisonReport(data.issues);
  const monthlyReport = buildMonthlyAuditReport(data.audits, data.issues);

  const exportWebsiteCsv = () => {
    exportToCsv(
      'website-accessibility-report.csv',
      [
        { key: 'name', label: 'Website' },
        { key: 'url', label: 'URL' },
        { key: 'projectName', label: 'Project' },
        { key: 'totalIssues', label: 'Total Issues' },
        { key: 'critical', label: 'Critical Issues' },
        { key: 'pending', label: 'Pending' },
        { key: 'resolved', label: 'Resolved' },
        { key: 'score', label: 'Accessibility Score (%)' },
        { key: 'lastAudited', label: 'Last Audited' },
      ],
      websiteReport
    );
    showToast('Website report exported as CSV.', 'success');
  };

  const exportIssuesCsv = () => {
    exportToCsv(
      'accessibility-issues-report.csv',
      [
        { key: 'id', label: 'Issue ID' },
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'severity', label: 'Severity' },
        { key: 'status', label: 'Status' },
        { key: 'websiteUrl', label: 'Affected URL' },
        { key: 'suggestedSolution', label: 'Suggested Solution' },
        { key: 'createdAt', label: 'Created Date' },
        { key: 'updatedAt', label: 'Updated Date' },
      ],
      data.issues
    );
    showToast('Full issues report exported as CSV.', 'success');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Accessibility Reports</h2>
          <p>Website-wise scores, severity breakdowns, resolution trends, and CSV exports.</p>
        </div>
        <div className="page-header-actions">
          <button type="button" className="btn btn-secondary" onClick={exportWebsiteCsv}>
            <Download size={15} /> Export Website CSV
          </button>
          <button type="button" className="btn btn-primary" onClick={exportIssuesCsv}>
            <Download size={15} /> Export Issues CSV
          </button>
        </div>
      </div>

      <section className="charts-grid" style={{ marginTop: 0 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <h3>Severity-Based Issue Report</h3>
              <p>Open vs resolved issues per severity level</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityReport}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fill: '#4B5563', fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fill: '#4B5563', fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="open" name="Pending" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolved" name="Resolved" fill="#059669" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Resolved vs Pending Report</h3>
              <p>Share of completed vs active remediation work</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusReport}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    label
                  >
                    {statusReport.map((entry) => (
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

        <div className="card span-2">
          <div className="card-header">
            <div>
              <h3>Monthly Audit Report</h3>
              <p>Monthly count of manual audits, newly logged defects, and resolved fixes</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyReport}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fill: '#4B5563', fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fill: '#4B5563', fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="audits" name="Manual Audits" stroke="#4F46E5" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="issuesLogged" name="Issues Logged" stroke="#DC2626" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="issuesResolved" name="Issues Resolved" stroke="#059669" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card span-2">
          <div className="card-header">
            <div>
              <h3>Accessibility Score Report by Website</h3>
              <p>Calculated score out of 100 based on unresolved issue severity</p>
            </div>
          </div>
          <div className="card-body">
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={websiteReport}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fill: '#4B5563', fontSize: 11.5 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: '#4B5563', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="score" name="Score (%)" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="card" style={{ marginTop: 20 }}>
        <div className="card-header">
          <div>
            <h3>Website-Wise Accessibility Breakdown</h3>
            <p>Detailed summary table ready for stakeholder export</p>
          </div>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Website</th>
                <th>Project</th>
                <th>Total</th>
                <th>Critical</th>
                <th>Pending</th>
                <th>Resolved</th>
                <th>Score</th>
                <th>Last Audited</th>
              </tr>
            </thead>
            <tbody>
              {websiteReport.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{row.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{row.url}</div>
                  </td>
                  <td>{row.projectName}</td>
                  <td style={{ fontWeight: 700 }}>{row.totalIssues}</td>
                  <td style={{ color: row.critical > 0 ? 'var(--color-critical)' : 'inherit', fontWeight: 700 }}>
                    {row.critical}
                  </td>
                  <td>{row.pending}</td>
                  <td style={{ color: 'var(--color-success)', fontWeight: 600 }}>{row.resolved}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 110 }}>
                      <div className="progress-track" style={{ width: 64 }}>
                        <div
                          className={`progress-fill ${
                            row.score >= 80 ? 'success' : row.score >= 55 ? 'warning' : 'critical'
                          }`}
                          style={{ width: `${row.score}%` }}
                        />
                      </div>
                      <strong>{row.score}%</strong>
                    </div>
                  </td>
                  <td style={{ color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                    {row.lastAudited}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
