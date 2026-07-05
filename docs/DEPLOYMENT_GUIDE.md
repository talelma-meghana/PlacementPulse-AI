# Deployment Guide

## Backend on Render

1. Create a new Web Service.
2. Set root directory to `backend`.
3. Build command:

```bash
npm install
```

4. Start command:

```bash
npm start
```

5. Add environment variables from `docs/ENVIRONMENT_VARIABLES.md`.

## Frontend on Vercel

1. Create a Vercel project.
2. Set root directory to `frontend`.
3. Build command:

```bash
npm run build
```

4. Output directory:

```text
dist
```

5. Set `VITE_API_BASE_URL` to the deployed backend API URL.

## Database on Railway

1. Create a MySQL service.
2. Run the SQL files from `database/` in this order:
   `schema.sql`, `constraints.sql`, `indexes.sql`, `views.sql`, `procedures.sql`, `triggers.sql`, `sample_data.sql`.
3. Copy Railway MySQL credentials into the backend environment variables.

## Production Notes

- Use strong JWT secrets.
- Set `COOKIE_SECURE=true` on HTTPS deployments.
- Configure `CLIENT_URL` to the deployed frontend domain.
- Keep the database SQL files version controlled and run migrations deliberately.
