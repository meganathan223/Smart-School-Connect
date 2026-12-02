# Project Overview

## Purpose

Smart School Connect is a school communication and homework management application. It gives teachers, students, and parents a shared place to manage classroom homework and follow submission progress. An Admin role is also available in the current application.

## Roles and responsibilities

| Role    | Current demo capabilities                                                                                             |
| ------- | --------------------------------------------------------------------------------------------------------------------- |
| Admin   | Sign in and access the admin-specific dashboard. Broader administration tools are planned for a later phase.          |
| Teacher | Create and publish homework for an assigned class; view student submissions; review submissions and provide feedback. |
| Student | View published homework for their class and submit an answer.                                                         |
| Parent  | View linked child information, published homework, submission status, teacher feedback, and basic progress.           |

## Main user workflow

```mermaid
flowchart TD
    T[Teacher signs in] --> H[Create and publish homework]
    H --> DB[(MongoDB)]
    DB --> S[Student signs in]
    S --> V[View published homework]
    V --> SUB[Submit answer]
    SUB --> DB
    DB --> TR[Teacher views submission]
    TR --> REV[Review and add feedback]
    REV --> DB
    DB --> P[Parent views child homework and progress]
```

## Main technology choices

- **React + Vite:** frontend application and development/build tooling.
- **React Router:** page navigation and protected role-specific routes.
- **Redux Toolkit:** shared application and feature state.
- **Axios:** frontend HTTP requests to the backend.
- **Node.js + Express:** backend API.
- **Mongoose + MongoDB:** data models and persistence.
- **JWT in an HttpOnly cookie:** authentication mechanism.
- **Zod:** request data validation.
- **Material UI:** frontend component library.

## Backend structure

The backend follows a layered structure:

```text
Request
  -> Route
  -> Middleware (authentication / authorization / validation)
  -> Controller
  -> Service (application rules)
  -> Repository (database operations)
  -> Mongoose Model
  -> MongoDB
```

- **Routes** map HTTP methods and paths to handlers.
- **Middleware** performs shared checks such as authentication, role authorization, and request validation.
- **Controllers** handle HTTP input and output.
- **Services** implement application rules and ownership checks.
- **Repositories** contain database queries.
- **Models** define MongoDB document structures.

## Frontend structure

The frontend separates pages and reusable components from API access and application state:

```text
React Pages / Components
  -> Redux dispatch / selectors
  -> Thunks
  -> API service modules
  -> Axios client
  -> Express API
```
