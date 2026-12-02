# API Overview

The frontend communicates with the backend through the Axios client. The API base URL is configured with `VITE_API_URL` and normally ends in `/api`.

For local development:

```text
http://localhost:5000/api
```

For deployment, use the Render backend URL followed by `/api`.

## Route groups

| Route group        | Purpose             | Current use                                                     |
| ------------------ | ------------------- | --------------------------------------------------------------- |
| `/api/health`      | Health check        | Check that the backend service is responding.                   |
| `/api/auth`        | Authentication      | Register student, login, get current user, logout.              |
| `/api/classes`     | Class information   | Teacher loads their assigned classes.                           |
| `/api/homework`    | Homework            | Teacher manages homework; students retrieve published homework. |
| `/api/submissions` | Student submissions | Students submit answers; teachers view and review submissions.  |
| `/api/parent`      | Parent data         | Parent retrieves linked children and a child's homework.        |

## Known endpoints used by the current frontend

| Method  | Endpoint                                   | Access / purpose                                                                 |
| ------- | ------------------------------------------ | -------------------------------------------------------------------------------- |
| `GET`   | `/api/health`                              | Health check.                                                                    |
| `POST`  | `/api/auth/register`                       | Register a student.                                                              |
| `POST`  | `/api/auth/login`                          | Authenticate a user.                                                             |
| `GET`   | `/api/auth/me`                             | Get the signed-in user's public details.                                         |
| `POST`  | `/api/auth/logout`                         | Clear the authentication cookie.                                                 |
| `GET`   | `/api/classes/teacher`                     | Teacher retrieves assigned classes.                                              |
| `POST`  | `/api/submissions`                         | Student submits homework.                                                        |
| `GET`   | `/api/submissions/student`                 | Student retrieves their submissions.                                             |
| `GET`   | `/api/submissions/teacher`                 | Teacher retrieves submissions for their classes.                                 |
| `PATCH` | `/api/submissions/:id/review`              | Teacher reviews a submission and provides feedback.                              |
| `GET`   | `/api/parent/children`                     | Parent retrieves linked children.                                                |
| `GET`   | `/api/parent/children/:studentId/homework` | Parent retrieves a linked child's published homework and submission information. |

## Authentication and authorization notes

- Login uses an HttpOnly cookie containing the JWT.
- The frontend Axios client must use `withCredentials: true` so the browser sends the cookie with API requests.
- The backend CORS configuration must allow the exact frontend origin and credentials.
- Role middleware restricts routes to the intended roles.
- Never place JWT secrets, database credentials, or other private keys in frontend environment variables. Vite variables are exposed to the browser bundle.

## Error response notes

The backend uses centralized error handling. During debugging, inspect the HTTP status and response body in the browser Network tab, then inspect Render logs for the server-side stack trace. Avoid returning database credentials, tokens, or sensitive stack traces to the browser in production.
