# Web-Accessibility-Issue-Tracker

A modern, responsive **frontend-only** SaaS web application for planning manual WCAG accessibility audits, evaluating checklists, tracking severity-classified issues, assigning developer tasks, verifying fixes, and exporting compliance reports.

> **100% Frontend Only:** Built strictly with React.js, Vite, HTML5, CSS3, JavaScript ES6+, React Router DOM, Lucide React, Recharts, React Context API, and browser **LocalStorage**. No Firebase, backend server, external database, or authentication API is used.

**Repository:** [https://github.com/santhiya-mohanasundaram/Web-Accessibility-Issue-Tracker](https://github.com/santhiya-mohanasundaram/Web-Accessibility-Issue-Tracker)

## Project Objectives

- Provide a beginner-friendly workflow for newly registered users to create projects, register websites, and run manual WCAG audits.
- Maintain strict **user-specific data separation** using per-user LocalStorage keys.
- Offer an interactive 8-category manual accessibility checklist (`Passed`, `Failed`, `Needs Review`, `Not Applicable`).
- Support end-to-end issue lifecycle management from discovery to verification and CSV reporting.

## Main Features & Modules

1. User Registration & Login (LocalStorage-based sessions)
2. Role-Based Navigation (Admin, Project Owner, Developer, Accessibility Auditor)
3. First-Time User Onboarding & Analytics Dashboard
4. Project Management (CRUD)
5. Website URL Registration with validation & duplicate prevention
6. Selectable Demo Websites (`W3C Accessibility`, `GOV.UK`, `Mozilla`, `Example Website`)
7. Registered Websites Management (search, filter, sort, pagination)
8. Manual Accessibility Audits
9. Interactive 8-Category Accessibility Checklist
10. Issue Classification & Severity Management (`Critical`, `High`, `Medium`, `Low`)
11. Issue Assignment & Developer Workflow
12. Issue Comments & Activity History
13. Fix Verification Queue & Audit Trail
14. Accessibility Reports with Recharts & CSV Export
15. User Profile & LocalStorage Settings (with Reset Demo Data)

## Technology Stack

- **React 18** + **Vite 6**
- **React Router DOM v6**
- **React Context API**
- **Lucide React** (icons)
- **Recharts** (interactive data visualizations)
- **CSS3** (custom properties: Royal Purple `#6D4AFF`, Midnight Blue `#172554`, Ice Blue `#38BDF8`, Soft White `#F8FAFC`, Slate `#1E293B`)
- **Browser LocalStorage** (client-side persistence)

## Folder Structure

```text
Web-Accessibility-Issue-Tracker/
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Installation & Run Instructions

```bash
cd Frontend
npm install
npm run dev
```

Build for production:

```bash
cd Frontend
npm run build
```

## Demo Functionality

All seeded demo accounts use password `Password@123`:

| Role | Email |
| --- | --- |
| Admin | `admin@a11ytracker.demo` |
| Project Owner | `owner@a11ytracker.demo` |
| Developer | `dev@a11ytracker.demo` |
| Accessibility Auditor | `auditor@a11ytracker.demo` |

Newly registered accounts start with an isolated, empty workspace.

## Screenshots

_Screenshots can be added to `docs/screenshots/` after running the app locally (`npm run dev`)._

## GitHub Repository

[https://github.com/santhiya-mohanasundaram/Web-Accessibility-Issue-Tracker](https://github.com/santhiya-mohanasundaram/Web-Accessibility-Issue-Tracker)
