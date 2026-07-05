# API Documentation

The backend exposes REST APIs under:

```text
http://localhost:5000/api/v1
```

Swagger UI is available at:

```text
http://localhost:5000/api-docs
```

## Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Login and receive access/refresh tokens |
| POST | `/auth/refresh` | Refresh JWT tokens |
| POST | `/auth/logout` | Clear auth cookies |
| GET | `/auth/me` | Read current user from JWT |

## Resource APIs

All resource routes require authentication.

| Resource | Base Endpoint |
| --- | --- |
| Departments | `/departments` |
| Students | `/students` |
| Companies | `/companies` |
| Recruiters | `/recruiters` |
| Placement Drives | `/drives` |
| Applications | `/applications` |
| Interview Rounds | `/interviews/rounds` |
| Interview Results | `/interviews/results` |
| Offers | `/offers` |
| Notifications | `/notifications` |

Each resource supports:

- `GET /` with `page`, `limit`, `search`, `sortBy`, `sortOrder`, and supported filters
- `GET /:id`
- `POST /`
- `PUT /:id`
- `DELETE /:id`

Write operations are role protected. Admin and placement officer roles can manage most resources; recruiter and student access is allowed where the MVP workflow requires it.

## Analytics APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/analytics/dashboard` | Combined dashboard payload |
| GET | `/analytics/overview` | KPI cards |
| GET | `/analytics/department-placement` | Department placement stats |
| GET | `/analytics/salary-distribution` | Salary bucket data |
| GET | `/analytics/monthly-hiring` | Monthly accepted offers |
| GET | `/analytics/company-hiring` | Company hiring count |
| GET | `/analytics/offer-acceptance` | Offer status distribution |
| GET | `/analytics/skill-distribution` | Skill count distribution |
