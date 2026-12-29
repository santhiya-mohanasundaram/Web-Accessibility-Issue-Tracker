USE web_accessibility_tracker;

CREATE INDEX idx_web_projects_owner ON web_projects (owner_id);
CREATE INDEX idx_websites_project ON websites (project_id);
CREATE INDEX idx_websites_environment ON websites (environment);
CREATE INDEX idx_audit_sessions_website ON audit_sessions (website_id);
CREATE INDEX idx_audit_sessions_auditor ON audit_sessions (auditor_id);
CREATE INDEX idx_audit_sessions_date ON audit_sessions (audit_date);
CREATE INDEX idx_checklist_results_session ON checklist_results (session_id);
CREATE INDEX idx_audit_issues_session ON audit_issues (session_id);
CREATE INDEX idx_audit_issues_severity ON audit_issues (severity);
CREATE INDEX idx_audit_issues_status ON audit_issues (status);
CREATE INDEX idx_issue_assignments_to ON issue_assignments (assigned_to);
CREATE INDEX idx_issue_assignments_issue ON issue_assignments (issue_id);
CREATE INDEX idx_issue_comments_issue ON issue_comments (issue_id);
CREATE INDEX idx_fix_verifications_issue ON fix_verifications (issue_id);
CREATE INDEX idx_notifications_user ON notifications (user_id, is_read);
CREATE INDEX idx_activity_logs_user ON activity_logs (user_id);
