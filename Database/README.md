# Database Setup Guide (MySQL 8)

Database name: web_accessibility_tracker

## Execution Order
Run the scripts in order against MySQL 8:

1. 01_create_database.sql - Creates the database with utf8mb4 encoding
2. 02_create_tables.sql - Creates all 14 core tables
3. 03_foreign_keys.sql - Adds foreign key constraints
4. 04_indexes.sql - Creates query performance indexes
5. 05_seed_data.sql - Seeds default roles and 8 manual accessibility checklist rules
6. 06_reporting_views.sql - Optional reporting views
7. 07_integrity_checks.sql - Optional read-only integrity checks
8. 08_common_queries.sql - Optional reference queries

> Note: Seed scripts contain no real user passwords or fake automated scan results.
