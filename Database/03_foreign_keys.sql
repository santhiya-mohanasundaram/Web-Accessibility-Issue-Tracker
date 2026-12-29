USE web_accessibility_tracker;

ALTER TABLE user_roles
    ADD CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles (role_id) ON DELETE CASCADE;

ALTER TABLE web_projects
    ADD CONSTRAINT fk_web_projects_owner FOREIGN KEY (owner_id) REFERENCES users (user_id);

ALTER TABLE websites
    ADD CONSTRAINT fk_websites_project FOREIGN KEY (project_id) REFERENCES web_projects (project_id) ON DELETE CASCADE;

ALTER TABLE audit_sessions
    ADD CONSTRAINT fk_audit_sessions_website FOREIGN KEY (website_id) REFERENCES websites (website_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_audit_sessions_auditor FOREIGN KEY (auditor_id) REFERENCES users (user_id);

ALTER TABLE checklist_results
    ADD CONSTRAINT fk_checklist_results_session FOREIGN KEY (session_id) REFERENCES audit_sessions (session_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_checklist_results_rule FOREIGN KEY (rule_id) REFERENCES accessibility_rules (rule_id),
    ADD CONSTRAINT fk_checklist_results_user FOREIGN KEY (checked_by) REFERENCES users (user_id) ON DELETE SET NULL;

ALTER TABLE audit_issues
    ADD CONSTRAINT fk_audit_issues_session FOREIGN KEY (session_id) REFERENCES audit_sessions (session_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_audit_issues_rule FOREIGN KEY (rule_id) REFERENCES accessibility_rules (rule_id) ON DELETE SET NULL,
    ADD CONSTRAINT fk_audit_issues_created_by FOREIGN KEY (created_by) REFERENCES users (user_id);

ALTER TABLE issue_assignments
    ADD CONSTRAINT fk_issue_assignments_issue FOREIGN KEY (issue_id) REFERENCES audit_issues (issue_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_issue_assignments_to FOREIGN KEY (assigned_to) REFERENCES users (user_id),
    ADD CONSTRAINT fk_issue_assignments_by FOREIGN KEY (assigned_by) REFERENCES users (user_id);

ALTER TABLE issue_comments
    ADD CONSTRAINT fk_issue_comments_issue FOREIGN KEY (issue_id) REFERENCES audit_issues (issue_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_issue_comments_user FOREIGN KEY (user_id) REFERENCES users (user_id);

ALTER TABLE fix_verifications
    ADD CONSTRAINT fk_fix_verifications_issue FOREIGN KEY (issue_id) REFERENCES audit_issues (issue_id) ON DELETE CASCADE,
    ADD CONSTRAINT fk_fix_verifications_user FOREIGN KEY (verified_by) REFERENCES users (user_id);

ALTER TABLE notifications
    ADD CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE;

ALTER TABLE activity_logs
    ADD CONSTRAINT fk_activity_logs_user FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE SET NULL;
