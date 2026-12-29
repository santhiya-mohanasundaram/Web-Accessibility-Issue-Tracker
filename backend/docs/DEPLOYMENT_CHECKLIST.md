# Production Deployment Checklist

- [ ] Provision MySQL 8 database web_accessibility_tracker
- [ ] Set DB_URL, DB_USERNAME, DB_PASSWORD via environment variables
- [ ] Set a strong Base64-encoded JWT_SECRET (minimum 256 bits)
- [ ] Set CORS_ALLOWED_ORIGINS to the production React frontend origin
- [ ] Set JPA_DDL_AUTO=validate in production
- [ ] Verify /actuator/health responds with UP
- [ ] Confirm no .env files or secrets are present in version control
