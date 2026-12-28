import { useState } from 'react';
import { CheckCircle2, Play, ListTodo } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SeverityBadge, StatusBadge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';

export function DeveloperTasksPage() {
  const { data, updateIssue } = useAppData();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [filter, setFilter] = useState('all');

  const tasks = data.issues.filter((issue) => {
    if (filter === 'mine') return issue.assigneeId === user?.id;
    return ['Assigned', 'In Progress', 'Fixed'].includes(issue.status);
  });

  const handleTransition = (issue, nextStatus) => {
    updateIssue(issue.id, { status: nextStatus });
    showToast(`${issue.id} moved to ${nextStatus}.`, 'success');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Developer Tasks</h2>
          <p>Focus on assigned accessibility fixes and advance remediation statuses.</p>
        </div>
        <div className="page-header-actions">
          <button
            type="button"
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            All Active Tasks
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'mine' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('mine')}
          >
            Assigned to Me
          </button>
        </div>
      </div>

      <div className="card">
        {tasks.length === 0 ? (
          <EmptyState
            icon={ListTodo}
            title="No active developer tasks"
            description="Assign an accessibility issue to a developer to see it appear here."
          />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Task</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Quick Action</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{task.id}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{task.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        {task.websiteUrl}
                      </div>
                    </td>
                    <td><SeverityBadge severity={task.severity} /></td>
                    <td><StatusBadge status={task.status} /></td>
                    <td>
                      <div className="table-actions">
                        {task.status === 'Assigned' && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleTransition(task, 'In Progress')}
                          >
                            <Play size={13} /> Start
                          </button>
                        )}
                        {['Assigned', 'In Progress'].includes(task.status) && (
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => handleTransition(task, 'Fixed')}
                          >
                            <CheckCircle2 size={13} /> Mark Fixed
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
