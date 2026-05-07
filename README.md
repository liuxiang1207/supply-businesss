# Supply Chain Risk - Project

This workspace contains two folders:

- `fronted` — React frontend (Vite)
- `backend` — Express backend (MySQL)

## Quick start

1. Start MySQL and create the database or run the SQL in `backend/sql/init.sql`.
	You can run the included runner script which uses your `.env` credentials:

```bash
node backend/scripts/run-init.js
```
2. Backend:

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Server will run at `http://localhost:3000`.

3. Frontend:

```bash
cd fronted
npm install
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

- `POST /api/auth/register` — body: `{ username?, email, password }`
- `POST /api/auth/login` — body: `{ email, password }` — returns `{ token }`

Email verification

- After registering, a verification link is printed to the backend console and returned in the response (for testing). Visit the link or call `GET /api/auth/verify?token=...` to verify the account.

## Docker (one-step)

You can run the whole stack with Docker Compose (MySQL + backend + frontend). From the project root:

```bash
docker compose up --build
```

This will expose:

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

Notes:
- The MySQL service uses `MYSQL_ROOT_PASSWORD=123456` and creates the `biz_db` database from `backend/sql/init.sql`.
- Backend environment variables are injected via `docker-compose.yml` (JWT secret `devsecret` for development).



