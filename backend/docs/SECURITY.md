# Security Architecture

- **Stateless Auth:** Spring Security with SessionCreationPolicy.STATELESS
- **Tokens:** JJWT 0.12.5 HMAC-SHA256 signed JWTs configured via JWT_SECRET and JWT_EXPIRATION_MS
- **Passwords:** Hashed exclusively using BCryptPasswordEncoder
- **Roles:** ADMIN, PROJECT_OWNER, DEVELOPER, AUDITOR
- **CORS:** Configurable allowed origins via CORS_ALLOWED_ORIGINS
- **Secrets:** Never commit .env or hardcoded credentials; use .env.example as a template
