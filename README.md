# Task Manager (React + Express + MongoDB)

A full-featured Task Manager web app showcasing modern React patterns and an Express + MongoDB backend.

## Local Development

- Prereqs: Node 18+, npm, MongoDB running locally
- Server env: copy `server/.env.example` to `server/.env` and fill values
- Client env: copy `client/.env.example` to `client/.env`

### Scripts

- Server: `cd server && npm install && npm run dev`
- Client: `cd client && npm install && npm run dev`

Backend runs at `http://localhost:5000` (configurable). Frontend runs at `http://localhost:5173`.

## Features
- Auth (JWT), protected routes
- Task CRUD, filters, search, sorting, analytics
- React Router, React Query, React Hook Form + Yup
- Tailwind CSS theming (light/dark)
- Testing: Jest/RTL, Supertest, Cypress
- CI: GitHub Actions

## Environment
Server `.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_manager
JWT_SECRET=replace-with-strong-secret
CLIENT_ORIGIN=http://localhost:5173
```

Client `.env`:
```
VITE_API_URL=http://localhost:5000/api/v1
```


