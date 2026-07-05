# Environment Variables

## Backend

Create `backend/.env` from `backend/.env.example`.

| Variable | Description | Example |
| --- | --- | --- |
| `NODE_ENV` | Runtime mode | `development` |
| `PORT` | Backend port | `5000` |
| `API_PREFIX` | API route prefix | `/api/v1` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `password` |
| `DB_NAME` | MySQL database | `placementpulse` |
| `DB_CONNECTION_LIMIT` | Pool size | `10` |
| `JWT_ACCESS_SECRET` | Access token secret | `change_this` |
| `JWT_REFRESH_SECRET` | Refresh token secret | `change_this` |
| `JWT_ACCESS_EXPIRES_IN` | Access token lifetime | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token lifetime | `7d` |
| `CLIENT_URL` | Frontend origin | `http://localhost:5173` |
| `COOKIE_SECURE` | HTTPS cookie mode | `false` |

## Frontend

Create `frontend/.env` from `frontend/.env.example`.

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:5000/api/v1` |
