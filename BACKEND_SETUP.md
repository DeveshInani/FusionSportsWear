# Backend Setup

This guide covers local setup for the FastAPI backend in `Backend/`.

## Tech Stack

- Python 3.10+
- FastAPI
- SQLAlchemy 2
- Pydantic 2
- Alembic
- MySQL 8+

## Prerequisites

- Python 3.10 or newer installed
- MySQL running locally or reachable from your machine
- A database created for this project

## Backend Folder

```powershell
cd Backend
```

## 1. Create and activate a virtual environment

```powershell
python -m venv venv
.\venv\Scripts\activate
```

## 2. Install dependencies

```powershell
pip install -r requirements.txt
```

Current Python dependencies are defined in `Backend/requirements.txt`.

## 3. Configure environment variables

Copy `Backend/.env.example` to `Backend/.env` and update the values for your machine.

Example:

```env
APP_NAME="Fusion SportsWear API"
ENV=development
VERSION=1.0.0
CORS_ORIGINS=["http://localhost:5173","http://localhost:5174"]

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=fusionSportsWear_db
DB_USER=your_username
DB_PASSWORD=your_password
DATABASE_URL=mysql+pymysql://your_username:your_password@127.0.0.1:3306/fusionSportsWear_db

JWT_SECRET_KEY=replace-with-a-long-random-secret
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

## 4. Create the MySQL database

Create the database before starting the API.

Example:

```sql
CREATE DATABASE fusionSportsWear_db;
```

## 5. Start the API

Use this command from inside `Backend/`:

```powershell
python -m uvicorn app.main:app --reload
```

The API will be available at:
- `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Windows Note

If `uvicorn app.main:app --reload` fails because `uvicorn.exe` is blocked by Windows App Control, use:

```powershell
python -m uvicorn app.main:app --reload
```

That runs the same server through Python and is safer on locked-down machines.

## Database and Migrations

Important behavior in the current codebase:

- `Backend/app/main.py` calls `Base.metadata.create_all(bind=engine)` on startup.
- That means missing tables are auto-created when the API starts.
- Alembic migration files also exist in `Backend/migrations/versions`.

Recommended local workflow:

1. Create the MySQL database.
2. Set `Backend/.env`.
3. Start the API with `python -m uvicorn app.main:app --reload`.

If your team relies on Alembic for schema history, you can also run:

```powershell
alembic upgrade head
```

## Seeding Data

There is a seed script at `Backend/scripts/seed_data.py`.

Run it only if you intentionally want to reset and repopulate your local database:

```powershell
python scripts/seed_data.py
```

Important:
- this script drops all existing tables
- recreates the schema
- inserts seed roles, users, and sample catalogue data

Do not run it against a database that contains important data.

## API Modules

The backend currently exposes these main route groups:

- `/api/v1/auth`
- `/api/v1/catalogue`
- `/api/v1/enquiries`
- `/api/v1/staff`
- `/api/v1/attendance`
- `/api/v1/custom-orders`
- `/api/v1/users`

## Troubleshooting

### Backend does not start

Check:
- MySQL is running
- the database exists
- `DATABASE_URL` is valid
- your virtual environment is activated

### Frontend cannot connect to API

Make sure:
- backend is running on `http://localhost:8000`
- `CORS_ORIGINS` includes your frontend URL
- frontend `VITE_API_URL` points to `http://localhost:8000/api/v1`

### `email-validator` or other module errors

Reinstall dependencies:

```powershell
pip install -r requirements.txt
```

### Migration drift or schema mismatch

Check:
- `Backend/migrations/versions`
- model changes under `Backend/app/modules`
- whether local data needs a fresh reset

If you are working locally and can discard data, reseeding may be simpler than patching manually.
