export function computeDeveloperWorkload(users = [], issues = []) {
  return users.map((user) => {
    const mine = issues.filter((i) => i.assigneeId === user.id);
    const active = mine.filter((i) => ['Open', 'Assigned', 'In Progress'].includes(i.status));
    const fixed = mine.filter((i) => i.status === 'Fixed');
    const verified = mine.filter((i) => i.status === 'Verified');
    const critical = active.filter((i) => i.severity === 'Critical');

    return {
      userId: user.id,
      name: user.name,
      role: user.role,
      totalAssigned: mine.length,
      activeCount: active.length,
      criticalCount: critical.length,
      fixedCount: fixed.length,
      verifiedCount: verified.length,
    };
  });
}
