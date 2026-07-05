# Architecture

PlacementPulse AI follows a placement-ready MVC architecture.

```mermaid
flowchart TD
    User["Browser User"] --> Frontend["React + Vite Frontend"]
    Frontend --> Router["React Router Protected Routes"]
    Frontend --> Query["TanStack Query + Axios"]
    Query --> API["Express API"]
    API --> Auth["Auth, Role, Validation Middleware"]
    API --> Controllers["Controllers"]
    Controllers --> Services["Services"]
    Services --> Models["Models"]
    Models --> MySQL["MySQL placementpulse Database"]
    API --> Swagger["Swagger UI /api-docs"]
```

## Backend

- Runtime: Node.js
- Framework: Express.js
- Pattern: MVC with services and reusable model helpers
- Database driver: MySQL2
- Authentication: JWT access token and refresh token
- Security: Helmet, CORS, cookie-parser, bcrypt password hashing
- Validation: express-validator
- Documentation: Swagger UI at `/api-docs`

## Frontend

- Framework: React with Vite
- Routing: React Router
- Server state: TanStack Query
- API client: Axios with JWT interceptor and refresh handling
- Charts: Recharts and Chart.js dependency available
- Styling: TailwindCSS
- UX: responsive layout, dark mode, loading states, protected pages

## Database

The database layer is complete and intentionally stable. Existing table names and SQL files should not be redesigned during MVP work.
