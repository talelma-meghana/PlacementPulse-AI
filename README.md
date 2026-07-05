# PlacementPulse AI

PlacementPulse AI is a placement management and analytics MVP built with MySQL, Express.js, React, and Vite.

## Features

- MySQL database layer with schema, constraints, indexes, views, procedures, triggers, sample data, and 100 SQL queries.
- Express MVC backend with JWT authentication, refresh tokens, role middleware, validation, error handling, Swagger UI, CRUD APIs, and analytics APIs.
- React frontend with protected routes, login/register, dashboard, analytics charts, resource tables, filtering, sorting, pagination, CSV export, Excel-readable export, responsive layout, and dark mode.

## Project Structure

```text
PlacementPulse-AI/
  backend/     Express API
  database/    MySQL database layer
  docs/        Architecture, API, deployment, environment docs
  frontend/    React Vite app
```

## Quick Start

1. Create the database in MySQL by running the SQL files in `database/` in this order:
   `schema.sql`, `constraints.sql`, `indexes.sql`, `views.sql`, `procedures.sql`, `triggers.sql`, `sample_data.sql`.
2. Copy `backend/.env.example` to `backend/.env` and update MySQL credentials.
3. Start the backend:

```bash
cd backend
npm install
npm run dev
```

4. Copy `frontend/.env.example` to `frontend/.env`.
5. Start the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Checks

```bash
cd backend
npm run lint
npm test

cd ../frontend
npm run lint
npm run build
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [Environment Variables](docs/ENVIRONMENT_VARIABLES.md)
- [TODO](docs/TODO.md)
