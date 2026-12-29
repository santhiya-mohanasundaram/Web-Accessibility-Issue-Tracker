USE web_accessibility_tracker;

-- Issue counts grouped by severity
CREATE OR REPLACE VIEW vw_issues_by_severity AS
SELECT severity, COUNT(*) AS issue_count
FROM audit_issues
GROUP BY severity;

-- Issue counts per website
CREATE OR REPLACE VIEW vw_issues_by_website AS
SELECT
    w.website_id,
    w.website_name,
    w.project_id,
    COUNT(i.issue_id) AS issue_count
FROM websites w
LEFT JOIN audit_sessions a ON a.website_id = w.website_id
LEFT JOIN audit_issues i ON i.session_id = a.session_id
GROUP BY w.website_id, w.website_name, w.project_id;

-- Manual checklist score per audit session (excludes NOT_APPLICABLE)
CREATE OR REPLACE VIEW vw_audit_manual_score AS
SELECT
    session_id,
    SUM(CASE WHEN status = 'PASSED' THEN 1 ELSE 0 END) AS passed_count,
    SUM(CASE WHEN status = 'FAILED' THEN 1 ELSE 0 END) AS failed_count,
    SUM(CASE WHEN status = 'NEEDS_REVIEW' THEN 1 ELSE 0 END) AS needs_review_count,
    SUM(CASE WHEN status = 'NOT_APPLICABLE' THEN 1 ELSE 0 END) AS not_applicable_count,
    ROUND(
        CASE
            WHEN SUM(CASE WHEN status IN ('PASSED', 'FAILED', 'NEEDS_REVIEW') THEN 1 ELSE 0 END) > 0
            THEN (SUM(CASE WHEN status = 'PASSED' THEN 1 ELSE 0 END) * 100.0) /
                 SUM(CASE WHEN status IN ('PASSED', 'FAILED', 'NEEDS_REVIEW') THEN 1 ELSE 0 END)
            ELSE 0
        END, 2
    ) AS manual_score_percentage
FROM checklist_results
GROUP BY session_id;
