export function downloadWorkspaceBackup(user, workspaceData) {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: 'Web-Accessibility-Issue-Tracker',
    account: user ? { id: user.id, name: user.name, email: user.email, role: user.role } : null,
    data: workspaceData,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `a11y-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
