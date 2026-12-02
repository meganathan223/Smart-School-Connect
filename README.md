# Smart School Connect

A full-stack school communication and homework management application built with the MERN stack.

## Main features

- Role-based login for Admin, Teacher, Student, and Parent.
- Protected pages based on authentication and user role.
- Teacher can create and publish homework for an assigned class.
- Student can view published homework and submit answers.
- Teacher can view student submissions, mark them as reviewed, and provide feedback.
- Parent can view linked child details, homework, submission status, teacher feedback, and basic progress.
- JWT-based authentication using an HttpOnly cookie.
- MongoDB persistence for users, classes, homework, and submissions.

## Tech stack

**Frontend:** React, Vite, React Router, Material UI, Redux Toolkit, Axios.

**Backend:** Node.js, Express, Mongoose, Zod, JWT, bcrypt, cookie-parser, Helmet, CORS, express-rate-limit.

**Database and deployment:** MongoDB Atlas, Render (backend), Vercel (frontend).

## Project structure

```text
smart-school-connect/
├── client/                 # React + Vite frontend
├── server/                 # Express + MongoDB backend
├── docs/                   # Project and technical notes
├── README.md
└── .gitignore
```

The frontend uses a feature-based structure for Redux state, API services, pages, components, and routes. The backend separates routes, controllers, services, repositories, models, middleware, and validators.

## Run locally

### 1. Install dependencies

Open two terminals.

```bash
cd server
npm install
```

In the second terminal:

```bash
cd client
npm install
```

### 2. Configure the backend

Create `server/.env`:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
```

The backend connects to the `smart_school_connect` database. Keep real credentials and secrets in `.env`; never commit that file to GitHub.

### 3. Configure the frontend

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start the applications

In the backend terminal:

```bash
npm run dev
```

In the frontend terminal:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Local demo data

The backend includes development seed scripts. Run them from the `server/` directory, in this order:

```bash
npm run seed:demo
npm run seed:workflow
```

The first script creates the demo users and their class relationships. The second adds sample homework and a sample submission.

**Important:** These scripts are intended for local development. The demo seeder refuses to run when `NODE_ENV=production`. Do not bypass that protection or run the development seed scripts against the production database. Create or prepare production demo accounts and records through a separately controlled process.

Check the seed script or your local setup notes for the demo password configured in your environment. Do not publish a shared demo password in this repository.

## Documentation

- [Project overview](docs/01-PROJECT_OVERVIEW.md)
- [API overview](docs/02-API_OVERVIEW.md)
