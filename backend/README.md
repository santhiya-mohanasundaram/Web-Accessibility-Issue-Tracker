# Web Accessibility Issue Tracker — Backend

Spring Boot 3.x REST API backend for **manual** web accessibility auditing, checklist tracking, issue management, developer assignment, fix verification, and reporting.

> **Important:** All audits and checklist scores are recorded **manually** by human auditors. This backend does not perform automated website scanning and does not claim certified WCAG compliance.

## Tech Stack
- Java 17
- Spring Boot 3.2.5 (Web, Data JPA, Security, Validation, Actuator)
- MySQL 8
- JWT (`jjwt` 0.12.5) + BCrypt
- Maven
- Lombok
- JUnit 5 + Mockito

## Database Setup (MySQL 8)
Run the scripts in `../Database/` in order:
1. `01_create_database.sql`
2. `02_create_tables.sql`
3. `03_foreign_keys.sql`
4. `04_indexes.sql`
5. `05_seed_data.sql`

## Environment Configuration
Copy `.env.example` values into your environment variables (never commit real secrets):
```bash
SERVER_PORT=8080
DB_URL=jdbc:mysql://localhost:3306/web_accessibility_tracker?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=<strong-base64-encoded-256bit-secret>
JWT_EXPIRATION_MS=86400000
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
SPRING_PROFILES_ACTIVE=dev
```

## Build & Run
```bash
mvn clean test
mvn clean package
mvn spring-boot:run
```

## REST API Base URL
`/api/v1`

- **Auth:** `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `PUT /auth/change-password`, `POST /auth/forgot-password`, `POST /auth/reset-password`
- **Projects:** `POST /projects`, `GET /projects`, `GET /projects/{id}`, `PUT /projects/{id}`, `DELETE /projects/{id}`
- **Websites:** `POST /websites`, `GET /websites`, `GET /websites/{id}`, `PUT /websites/{id}`, `DELETE /websites/{id}`
- **Audits:** `POST /audits`, `GET /audits`, `GET /audits/{id}`, `PUT /audits/{id}`, `POST /audits/{id}/start`, `POST /audits/{id}/complete`, `DELETE /audits/{id}`
- **Checklists:** `POST /checklists/results`, `GET /checklists/audit/{auditId}`, `PUT /checklists/results/{id}`, `DELETE /checklists/results/{id}`
- **Issues:** `POST /issues`, `GET /issues`, `GET /issues/{id}`, `PUT /issues/{id}`, `DELETE /issues/{id}`
- **Assignments:** `POST /assignments`, `GET /assignments`, `PUT /assignments/{id}`
- **Comments:** `POST /issues/{issueId}/comments`, `GET /issues/{issueId}/comments`, `PUT /comments/{id}`, `DELETE /comments/{id}`
- **Verifications:** `POST /verifications`, `GET /verifications`, `PUT /verifications/{id}`
- **Reports:** `GET /reports/dashboard`, `GET /reports/issues`, `GET /reports/severity`, `GET /reports/websites`, `GET /reports/audits`, `GET /reports/accessibility-score`
- **Notifications:** `GET /notifications`, `PUT /notifications/{id}/read`
