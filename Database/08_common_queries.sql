USE web_accessibility_tracker;

-- List active projects with owner details
SELECT p.project_id, p.project_name, p.status, u.full_name AS owner_name
FROM web_projects p
JOIN users u ON u.user_id = p.owner_id
WHERE p.status = 'ACTIVE'
ORDER BY p.created_at DESC;

-- List open critical/high accessibility issues
SELECT i.issue_id, i.issue_title, i.severity, i.status, i.affected_page_url, w.website_name
FROM audit_issues i
JOIN audit_sessions a ON a.session_id = i.session_id
JOIN websites w ON w.website_id = a.website_id
WHERE i.status IN ('OPEN', 'ASSIGNED', 'IN_PROGRESS', 'REJECTED')
  AND i.severity IN ('CRITICAL', 'HIGH')
ORDER BY FIELD(i.severity, 'CRITICAL', 'HIGH'), i.created_at DESC;

-- Monthly manual audit count
SELECT DATE_FORMAT(audit_date, '%Y-%m') AS audit_month, COUNT(*) AS audit_count
FROM audit_sessions
GROUP BY audit_month
ORDER BY audit_month;
