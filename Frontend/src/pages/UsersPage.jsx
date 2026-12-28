import { Shield } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { ROLE_LIST, ROLE_DESCRIPTIONS } from '../data/roles';

export function UsersPage() {
  const { data, updateUser } = useAppData();
  const { showToast } = useToast();

  const handleRoleChange = (userId, nextRole) => {
    updateUser(userId, { role: nextRole });
    showToast('User role updated.', 'success');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Team &amp; Role Permissions</h2>
          <p>Manage demo user accounts and role-based frontend navigation privileges.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <h3>Registered Accounts ({data.users.length})</h3>
            <p>All accounts stored locally in browser LocalStorage</p>
          </div>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Job Title</th>
                <th>Department</th>
                <th>Joined</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map((member) => (
                <tr key={member.id}>
                  <td style={{ fontWeight: 600 }}>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.jobTitle || '—'}</td>
                  <td>{member.department || '—'}</td>
                  <td style={{ color: 'var(--color-text-muted)' }}>{member.joinedAt}</td>
                  <td>
                    <select
                      className="form-select"
                      value={member.role}
                      onChange={(e) => handleRoleChange(member.id, e.target.value)}
                      aria-label={`Change role for ${member.name}`}
                      style={{ minWidth: 185, padding: '6px 10px' }}
                    >
                      {ROLE_LIST.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="settings-grid">
        {ROLE_LIST.map((role) => (
          <div key={role} className="card">
            <div className="card-body" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="stat-icon purple" style={{ width: 38, height: 38 }}>
                <Shield size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: 15, marginBottom: 4 }}>{role}</h4>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                  {ROLE_DESCRIPTIONS[role]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
