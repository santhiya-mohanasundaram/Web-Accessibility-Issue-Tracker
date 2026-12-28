import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { ROLE_DESCRIPTIONS } from '../data/roles';

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { data } = useAppData();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    jobTitle: user?.jobTitle || '',
    department: user?.department || '',
    bio: user?.bio || '',
  });

  const assignedIssues = data.issues.filter((i) => i.assigneeId === user?.id).length;
  const reportedIssues = data.issues.filter((i) => i.reporterId === user?.id).length;
  const initials = (user?.name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      showToast('Name cannot be empty.', 'error');
      return;
    }
    updateProfile({
      name: form.name.trim(),
      jobTitle: form.jobTitle.trim(),
      department: form.department.trim(),
      bio: form.bio.trim(),
    });
    showToast('Profile saved to LocalStorage.', 'success');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>User Profile</h2>
          <p>Update your personal details and review your workspace activity.</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="card">
          <div className="profile-card-center">
            <div className="profile-avatar-lg">{initials}</div>
            <h3 style={{ fontSize: 19, marginBottom: 4 }}>{user?.name}</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 12 }}>
              {user?.email}
            </p>
            <span className="badge badge-purple">{user?.role}</span>
            <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginTop: 14, lineHeight: 1.5 }}>
              {ROLE_DESCRIPTIONS[user?.role]}
            </p>

            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--color-border)' }}>
              <div className="info-kv">
                <span>Assigned Issues</span>
                <strong>{assignedIssues}</strong>
              </div>
              <div className="info-kv">
                <span>Reported Issues</span>
                <strong>{reportedIssues}</strong>
              </div>
              <div className="info-kv">
                <span>Member Since</span>
                <strong>{user?.joinedAt || '—'}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3>Edit Profile Information</h3>
              <p>Changes persist automatically in browser LocalStorage</p>
            </div>
          </div>
          <div className="card-body">
            <form onSubmit={handleSave}>
              <div className="form-grid" style={{ marginBottom: 14 }}>
                <div className="form-group">
                  <label htmlFor="prof-name" className="form-label">Full Name</label>
                  <input
                    id="prof-name"
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="prof-email" className="form-label">Email Address</label>
                  <input
                    id="prof-email"
                    type="email"
                    className="form-input"
                    value={user?.email || ''}
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="prof-title" className="form-label">Job Title</label>
                  <input
                    id="prof-title"
                    type="text"
                    className="form-input"
                    value={form.jobTitle}
                    onChange={(e) => setForm((p) => ({ ...p, jobTitle: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="prof-dept" className="form-label">Department</label>
                  <input
                    id="prof-dept"
                    type="text"
                    className="form-input"
                    value={form.department}
                    onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="prof-bio" className="form-label">Bio</label>
                <textarea
                  id="prof-bio"
                  className="form-textarea"
                  value={form.bio}
                  onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                  placeholder="Share your accessibility focus areas..."
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Save size={15} /> Save Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
