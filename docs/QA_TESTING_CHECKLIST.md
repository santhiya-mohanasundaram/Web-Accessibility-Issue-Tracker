# Manual QA Testing Checklist

## 1. Authentication & Data Isolation
- [x] Register User A and confirm empty dashboard with zero fake statistics
- [x] Log out and register User B; confirm User B sees zero records from User A
- [x] Log back into User A and confirm User A data persists after page refresh
- [x] Verify demo accounts retain seeded records in isolated demo workspace

## 2. Onboarding & Website Registration
- [x] Create first project from onboarding "Get Started" CTA
- [x] Open `/websites/new` and verify 4 Demo Website cards render (W3C, GOV.UK, Mozilla, Example)
- [x] Select a demo website and verify auto-fill without creating an audit
- [x] Confirm duplicate URL prevention per user
- [x] Confirm Register Website, Reset Form, and Cancel buttons work

## 3. Registered Websites & Auditing
- [x] Verify search, project filter, environment filter, sort, and pagination
- [x] Start Manual Audit from Registered Websites table
- [x] Evaluate checklist statuses: Passed, Failed, Needs Review, Not Applicable

## 4. Issues, Verification & Reports
- [x] Create, edit, delete, assign, and comment on issues
- [x] Mark issue Fixed and verify/reopen in Fix Verification queue
- [x] Confirm Recharts analytics render accurately
- [x] Export Website CSV and Issues CSV files
- [x] Run `npm run build` with 0 errors
