# Tasks & Notes App

Full‑stack mini app built with **Node.js + Express + Prisma + PostgreSQL** on the backend and **React + Vite** on the frontend.  
Implements tasks CRUD (create, list, update status) with search, status filter, and pagination.

---

## 1. Database Setup

### 1.1. Create Database

In PostgreSQL, create a database (for example `tasks_notes_app`):

```sql
CREATE DATABASE tasks_notes_app;
```

### 1.2. Tables (raw SQL reference)

Prisma migrations will create the tables automatically, but here is the equivalent SQL for reference:

```sql
CREATE TABLE "Users" (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL
);

CREATE TABLE "Tasks" (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES "Users"(id),
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  status VARCHAR(32) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

You may also insert a demo user:

```sql
INSERT INTO "Users" (email, full_name) VALUES ('demo@example.com', 'Demo User');
```

---

## 2. Backend (`/backend`)

### 2.1. Environment variables

Create a `.env` file in the `backend` folder based on `.env.example`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/tasks_notes_app"
PORT=4000
```

Adjust user/password/host/port as needed for your local Postgres instance.

### 2.2. Install & migrate

```bash
cd backend
npm install
npx prisma generate
npm run prisma:migrate
```

Short explanation:

- `npx prisma generate` → generates the Prisma client (the code used to talk to the database).
- `npm run prisma:migrate` → applies migrations and creates/updates tables in the database based on `prisma/schema.prisma`.
  - Internally this runs `prisma migrate dev`.
  - Giving a name like `--name init` is optional; the first migration will still be created if you do not pass a name.

### 2.3. Run backend

```bash
cd backend
npm run dev
```

Backend will start on `http://localhost:4000`.

### 2.4. API summary

All routes are under `/api` and use a fake auth middleware that sets `req.user = { id: 1, email, full_name }`.

- `GET /api/tasks?status=&q=&limit=&offset=`
  - Filters:
    - `status` (optional): `"OPEN" | "IN_PROGRESS" | "DONE"`
    - `q` (optional): substring search on `title`
  - Pagination:
    - `limit` (default 10, max 50)
    - `offset` (default 0)
  - Response:
    ```json
    {
      "success": true,
      "meta": {
        "total": 17,
        "limit": 10,
        "offset": 0
      },
      "data": [
        /* array of tasks */
      ]
    }
    ```

- `POST /api/tasks`
  - Body:
    ```json
    {
      "title": "My task",
      "description": "Optional description"
    }
    ```
  - Creates a new task for the current user with:
    - `status = "OPEN"`
    - `created_at = NOW()`
  - Returns the created task.

- `PATCH /api/tasks/:id/status`
  - Body:
    ```json
    {
      "status": "OPEN" | "IN_PROGRESS" | "DONE"
    }
    ```
  - Only updates tasks belonging to the current user.
  - Returns updated task or `404` if not found / not owned.

On errors, backend responds with:

```json
{ "success": false, "message": "Error message" }
```

---

## 3. Frontend (`/frontend`)

### 3.1. Install & run

```bash
cd frontend
npm install
npm run dev
```

Vite dev server runs on `http://localhost:5173`.  
It proxies `/api` requests to `http://localhost:4000`, so make sure the backend is running.

### 3.2. Main screen: `TasksPage`

The main page includes:

- Search bar (for `q`) and status dropdown (All / Open / In Progress / Done).
- Tasks table with columns: Title, Status, Created At, Description, Actions.
- Pagination with **Previous / Next** buttons based on `limit` / `offset`.
- **New Task** form:
  - Title (required)
  - Description (optional)
  - On submit: `POST /api/tasks`, then refreshes list.
- **Advance Status** button per row:
  - Cycles `OPEN → IN_PROGRESS → DONE`.
  - Calls `PATCH /api/tasks/:id/status`, then refreshes list.

Basic loading and error states are shown (`"Loading..."`, `Error banner`).

---

## 4. Project Structure (high level)

- `backend/`
  - `src/`
    - `app.js` (Express app, middleware, routes)
    - `server.js` (entrypoint)
    - `routes/tasksRoutes.js`
    - `controllers/tasksController.js`
    - `services/tasksService.js`
    - `models/tasksModel.js` (all DB queries via Prisma)
    - `middlewares/authRequire.js` (fake auth)
    - `middlewares/errorHandler.js` (global error handling)
    - `db/prismaClient.js`
  - `prisma/schema.prisma`
  - `.env.example`

- `frontend/`
  - `src/`
    - `main.jsx`
    - `pages/tasksPage.jsx`
    - `components/taskFilters.jsx`
    - `components/taskTable.jsx`
    - `components/newTaskForm.jsx`
    - `components/pagination.jsx`
    - `styles.css`
  - `vite.config.mjs`
  - `index.html`

---

## 5. Notes

- Table names follow PascalCase: `Users`, `Tasks`.
- Column names are snake_case: `user_id`, `created_at`, etc. (handled via Prisma schema and mappings).
- All DB access is centralized in model files under `backend/src/models`.
