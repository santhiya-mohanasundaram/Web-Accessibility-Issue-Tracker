const PREFIX = 'a11y_tracker_notifications_';

export function loadUserNotifications(userId) {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(`${PREFIX}${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUserNotifications(userId, items) {
  if (!userId) return;
  localStorage.setItem(`${PREFIX}${userId}`, JSON.stringify(items));
}

export function pushNotification(userId, { title, message, type = 'info' }) {
  const existing = loadUserNotifications(userId);
  const next = [
    {
      id: `ntf-${Date.now().toString(36)}`,
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toISOString(),
    },
    ...existing,
  ];
  saveUserNotifications(userId, next);
  return next;
}
