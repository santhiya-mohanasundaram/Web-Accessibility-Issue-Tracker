import { useState, useEffect } from 'react';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { loadUserNotifications, saveUserNotifications } from '../services/notificationService';
import { EmptyState } from '../components/EmptyState';

export function NotificationsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(loadUserNotifications(user?.id));
  }, [user?.id]);

  const markAllRead = () => {
    const updated = items.map((n) => ({ ...n, read: true }));
    setItems(updated);
    saveUserNotifications(user?.id, updated);
  };

  const clearAll = () => {
    setItems([]);
    saveUserNotifications(user?.id, []);
  };

  const unreadCount = items.filter((n) => !n.read).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Notifications</h2>
          <p>{unreadCount} unread notifications stored locally for your account.</p>
        </div>
        {items.length > 0 && (
          <div className="page-header-actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={markAllRead}>
              <CheckCheck size={15} /> Mark All Read
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={clearAll}>
              <Trash2 size={15} /> Clear All
            </button>
          </div>
        )}
      </div>

      <div className="card">
        {items.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="You're all caught up"
            description="Notifications for new audits, issue assignments, and fix verifications will appear here."
          />
        ) : (
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map((n) => (
              <div
                key={n.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: 10,
                  border: '1px solid var(--color-border)',
                  background: n.read ? 'var(--color-bg)' : 'var(--color-primary-light)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <strong>{n.title}</strong>
                  <span style={{ fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                    {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{n.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
