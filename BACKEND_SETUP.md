# 🛠️ Fusion SportsWear - Backend Setup Guide

This guide provides detailed instructions for setting up and running the Fusion SportsWear FastAPI backend.

## 📋 Prerequisites
- **Python**: 3.10 or higher
- **MySQL**: 8.0+ (running on default port 3306)
- **Virtual Environment**: `venv` or `conda`

---

## ⚙️ 1. Environment Configuration

1. **Create a `.env` file** in the `Backend/` root directory.
2. **Add the following variables**:
```env
# Database Configuration
DATABASE_URL=mysql+pymysql://<user>:<password>@localhost/fusionsportswear

# Security (JWT)
SECRET_KEY=your_super_secret_jwt_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=43200

# App Meta
APP_NAME="Fusion Sports Wear API"
DEBUG=True
```

---

## 🏗️ 2. Installation & Setup

```powershell
# 1. Navigate to the project root
cd FusionSportsWear/Backend

# 2. Create and activate a Virtual Environment
python -m venv venv
.\venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Initialize Database (Alembic)
# Ensure your MySQL server is running and 'fusionsportswear' database is created.
alembic upgrade head

# 5. Seed Initial Data (Admin, Staff, and Sample Products)
python seed_data.py
```

---

## 🚀 3. Running the Server

Start the development server with hot-reload enabled:
```powershell
uvicorn app.main:app --reload
```
The API will be available at: **http://localhost:8000**
Interactive Swagger Docs: **http://localhost:8000/docs**

---

## 📂 4. Core Architecture (DDD)
The backend follows a modular, domain-driven structure:
- **`app/modules`**: Contains the core business logic (Users, Products, Attendance, Enquiries).
- **`app/core`**: Global configurations, security, and exception handlers.
- **`app/infrastructure`**: Database connection settings and SQLAlchemy setup.
- **`app/shared`**: Reusable dependencies like `get_db` and `current_user` checkers.

---

## 📝 5. Development Notes
- **Migrations**: Always run `alembic revision --autogenerate -m "description"` after modifying models in `app/modules`.
- **Validation**: All request/response bodies are validated using Pydantic v2.

---
© 2026 Fusion Sports Wear Engineering.
