# File Hub

Modern file manager with React frontend and Express + MongoDB backend.

## Stack

- Frontend: React + Vite
- Backend: Express + Mongoose
- Auth: JWT + bcrypt
- Uploads: multer (local disk)

## Project Structure

- `src/` - frontend app
- `backend/` - API server and database models

## 1) Frontend Setup

Create `/.env` from `/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Install and run:

```bash
npm install
npm run dev
```

## 2) Backend Setup

Create `/backend/.env` from `/backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/filehub
JWT_SECRET=replace_with_a_strong_secret
```

Install and run:

```bash
cd backend
npm install
npm run dev
```

## 3) MongoDB Connection

You can change the `MONGO_URI` value any time to your local MongoDB URI and database name. No code updates are required.

Example formats:

- `mongodb://127.0.0.1:27017/filehub`
- `mongodb://localhost:27017/your_database_name`

## Available Scripts

Frontend:

- `npm run dev`
- `npm run build`
- `npm run preview`

Backend (`/backend`):

- `npm run dev`
- `npm run start`
