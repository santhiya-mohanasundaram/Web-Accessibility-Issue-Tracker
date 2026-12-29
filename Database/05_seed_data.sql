USE web_accessibility_tracker;

-- Seed default roles (safe, idempotent)
INSERT IGNORE INTO roles (name) VALUES
    ('ADMIN'),
    ('PROJECT_OWNER'),
    ('DEVELOPER'),
    ('AUDITOR');

-- Seed manual accessibility checklist rules (no real user passwords or fake scan data)
INSERT IGNORE INTO accessibility_rules (rule_code, rule_name, category, wcag_reference, description) VALUES
    ('ALT-TEXT', 'Missing Image Alternative Text', 'Perceivable', 'WCAG 2.1 - 1.1.1', 'Ensure all meaningful images include descriptive alt text.'),
    ('COLOR-CONTRAST', 'Insufficient Colour Contrast', 'Perceivable', 'WCAG 2.1 - 1.4.3', 'Ensure text and interactive elements meet minimum contrast ratios.'),
    ('FORM-LABELS', 'Missing Form Labels', 'Understandable', 'WCAG 2.1 - 3.3.2', 'Ensure every form control has a properly associated visible label.'),
    ('KEYBOARD-NAV', 'Keyboard Navigation', 'Operable', 'WCAG 2.1 - 2.1.1', 'Ensure all functionality is operable through a keyboard interface.'),
    ('HEADING-STRUCT', 'Heading Structure', 'Perceivable', 'WCAG 2.1 - 1.3.1', 'Ensure headings follow a logical sequential hierarchy without skipped levels.'),
    ('LINK-ACCESS', 'Link Accessibility', 'Operable', 'WCAG 2.1 - 2.4.4', 'Ensure link text clearly describes the link destination or purpose.'),
    ('SCREEN-READER', 'Screen Reader Compatibility', 'Robust', 'WCAG 2.1 - 4.1.2', 'Ensure ARIA roles, names, and states are exposed properly to assistive technologies.'),
    ('NAV-ACCESS', 'Navigation Accessibility', 'Operable', 'WCAG 2.1 - 2.4.1', 'Ensure consistent navigation landmarks and skip-navigation mechanisms are present.');
