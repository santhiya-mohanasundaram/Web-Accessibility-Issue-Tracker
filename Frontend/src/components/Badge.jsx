export function SeverityBadge({ severity }) {
  const cls =
    severity === 'Critical'
      ? 'badge-critical'
      : severity === 'High'
      ? 'badge-high'
      : severity === 'Medium'
      ? 'badge-medium'
      : 'badge-low';
  return <span className={`badge ${cls}`}>{severity}</span>;
}

export function StatusBadge({ status }) {
  let cls = 'badge-neutral';
  if (status === 'Verified' || status === 'Completed' || status === 'Active' || status === 'Passed') {
    cls = 'badge-success';
  } else if (status === 'Fixed') {
    cls = 'badge-indigo';
  } else if (status === 'In Progress' || status === 'In Review' || status === 'Needs Review') {
    cls = 'badge-medium';
  } else if (status === 'Assigned') {
    cls = 'badge-purple';
  } else if (status === 'Open' || status === 'Failed') {
    cls = 'badge-critical';
  } else if (status === 'Rejected' || status === 'Not Applicable') {
    cls = 'badge-neutral';
  }
  return <span className={`badge ${cls}`}>{status}</span>;
}
