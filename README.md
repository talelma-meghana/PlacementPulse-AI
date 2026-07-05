# PlacementPulse AI

PlacementPulse AI is a placement management and analytics project for students, placement officers, recruiters, and administrators.

## MVP Scope

This repository is intentionally starting with the database layer first:

- MySQL schema
- Constraints and indexes
- Views
- Stored procedures
- Triggers
- Sample data
- SQL practice/reporting queries

AI, ML, email notifications, Docker, Redis, Power BI, chatbot, recommendation engine, and CI/CD are planned as future enhancements after the placement-ready MVP is complete.

## Project Structure

```text
PlacementPulse-AI/
  backend/
  database/
  dataset/
  docs/
  frontend/
```

## Database Setup

Open MySQL Workbench or the MySQL CLI and run the files in this order:

1. `database/schema.sql`
2. `database/constraints.sql`
3. `database/indexes.sql`
4. `database/views.sql`
5. `database/procedures.sql`
6. `database/triggers.sql`
7. `database/sample_data.sql`
8. `database/queries.sql`

The schema creates and uses the `placementpulse` database.
