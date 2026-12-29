USE web_accessibility_tracker;

-- Verify expected seeded roles exist
SELECT role_id, name FROM roles ORDER BY name;

-- Verify expected manual accessibility checklist rules exist
SELECT rule_id, rule_code, rule_name, wcag_reference FROM accessibility_rules ORDER BY rule_code;

-- Check for duplicate website URLs within the same project (should return 0 rows)
SELECT project_id, website_url, COUNT(*) AS dup_count
FROM websites
GROUP BY project_id, website_url
HAVING COUNT(*) > 1;

-- Check for duplicate checklist entries within the same audit session (should return 0 rows)
SELECT session_id, rule_id, COUNT(*) AS dup_count
FROM checklist_results
GROUP BY session_id, rule_id
HAVING COUNT(*) > 1;
