# Fusion SportsWear

Fusion SportsWear is a full-stack manufacturing and institutional sales platform for uniforms, sportswear, catalogue enquiries, custom orders, and admin operations.

This repository contains:
- `Frontend/`: a React + Vite application for the public website, catalogue, design studio, customer flows, and admin dashboards
- `Backend/`: a FastAPI + SQLAlchemy API backed by MySQL

## Stack

- Frontend: React 19, Vite, Framer Motion, Axios, Tailwind CSS, React Router, React Three Fiber
- Backend: FastAPI, SQLAlchemy 2, Pydantic 2, Alembic, PyMySQL, JWT-based auth
- Database: MySQL

## Main Features

- Public marketing pages such as Home, About, What We Serve, Our Process, and Contact
- Product catalogue with enquiry submission and WhatsApp contact flow
- Customer authentication and customer dashboard
- Admin dashboards for enquiries, staff, custom orders, and attendance
- Design studio with 3D garment assets under `Frontend/public/assets/3d`

## Project Structure

```text
FusionSportsWear/
|-- Backend/
|   |-- app/
|   |-- migrations/
|   |-- scripts/
|   `-- requirements.txt
|-- Frontend/
|   |-- public/
|   |-- src/
|   `-- package.json
|-- BACKEND_SETUP.md
|-- FRONTEND_SETUP.md
`-- readme.md
```

## Quick Start

### 1. Clone and enter the repository

```powershell
git clone https://github.com/DeveshInani/FusionSportsWear.git
cd FusionSportsWear
```

### 2. Set up the backend

Follow [BACKEND_SETUP.md](./BACKEND_SETUP.md).

### 3. Set up the frontend

Follow [FRONTEND_SETUP.md](./FRONTEND_SETUP.md).

### 4. Run both apps

- Backend API: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`
- Frontend app: `http://localhost:5173`

## Environment Summary

### Backend

The backend reads configuration from `Backend/.env`. A sample file is available at `Backend/.env.example`.

Important variables:
- `DATABASE_URL`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `CORS_ORIGINS`
- `JWT_SECRET_KEY`

### Frontend

The frontend can use `Frontend/.env` with these values:

```env
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=Fusion SportsWear
VITE_ENV=development
```

## Notes

- The backend currently calls `Base.metadata.create_all()` on startup, so tables are created if they do not exist.
- Alembic migrations are still present in `Backend/migrations/versions` and should be kept in sync for team environments and production-style deployments.
- `Backend/scripts/seed_data.py` drops and recreates tables before seeding. Use it only when you intentionally want to reset local data.
- On some Windows environments, `uvicorn.exe` may be blocked by App Control. If that happens, start the API with `python -m uvicorn app.main:app --reload`.
- Some 3D assets in `Frontend/public/assets/3d` are large. GitHub may warn about them; Git LFS is recommended if asset usage grows.

## Useful Commands

### Backend

```powershell
cd Backend
.\venv\Scripts\activate
python -m uvicorn app.main:app --reload
```

### Frontend

```powershell
cd Frontend
npm install
npm run dev
```

## Related Docs

- [Backend setup](./BACKEND_SETUP.md)
- [Frontend setup](./FRONTEND_SETUP.md)
