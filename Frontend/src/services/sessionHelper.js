const DEFAULT_MAX_AGE_HOURS = 24 * 7;

export function createSessionPayload(userId) {
  return {
    userId,
    loggedInAt: new Date().toISOString(),
  };
}

export function isSessionExpired(session, maxAgeHours = DEFAULT_MAX_AGE_HOURS) {
  if (!session || !session.loggedInAt) return true;
  const loggedTime = new Date(session.loggedInAt).getTime();
  if (Number.isNaN(loggedTime)) return true;
  return Date.now() - loggedTime > maxAgeHours * 60 * 60 * 1000;
}

export function formatSessionTime(session) {
  if (!session?.loggedInAt) return 'Unknown';
  const date = new Date(session.loggedInAt);
  return Number.isNaN(date.getTime()) ? 'Unknown' : date.toLocaleString();
}
