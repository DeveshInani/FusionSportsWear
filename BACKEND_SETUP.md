# 🚀 Fusion SportsWear - Backend Setup & Architecture

This document summarizes the steps taken to build the industry-grade backend for Fusion SportsWear from scratch.

---

## 🏗️ 1. Project Structure
We organized the backend using a **Domain-Driven Design (DDD)** approach to ensure scalability.
- `app/Infrastructure`: Database connection and engine setup.
- `app/core`: Shared logic like security, config, and permissions.
- `app/domains`: Feature-specific logic (Users, Products, Roles, Enquiries).
- `app/shared`: Global dependencies and utilities.
- `app/middleware`: Custom authentication and request handling.

---

## ⚙️ 2. Configuration & Environment
- **Pydantic Settings**: Replaced basic `os.getenv` with `BaseSettings` for type validation and "fail-fast" checks.
- **Dynamic Pathing**:Configured the app to automatically find the root-level `.env` file even when running from subdirectories.
- **Security**: Moved all sensitive data (DB passwords, JWT keys) to `.env`. Created `.env.example` as a template for other developers.

---

## 🗄️ 3. Database & Alembic
- **SQLAlchemy**: Setup an asynchronous-ready engine and `SessionLocal` factory.
- **Renaming**: Renamed `product-catalogue` to `catalogue` to fix Python import issues caused by hyphens.
- **Models**: Created all core database tables:
  - `users`: Authentication and profile.
  - `roles`: Role-based access (admin, staff, etc.).
  - `products`: Full catalogue specs (price, SKU, PDF URLs).
  - `enquiries`: Customer inquiry tracking with status enums.
- **Alembic**:
  - Rewrote `alembic.ini` from scratch (fixed broken format).
  - Configured `env.py` to handle special characters (like `@`) in passwords using `%` escaping.
  - Successfully ran the first migration `initial_tables`.

---

## 🔒 4. Security & Authentication
- **Hashing**: Integrated `passlib` (bcrypt) for one-way password encryption.
- **JWT**: Setup `python-jose` to generate signed tokens with expiration logic.
- **Middleware**: Created a `validate_token` layer to protect private routes.
- **RBAC (Role Based Access Control)**: Built a reusable `RoleChecker` dependency to restrict access to Admins or Staff.

---

## 🌐 5. FastAPI Implementation
- **Application**: Initialized `app` in `main.py` with dynamic metadata pulled from `.env`.
- **CORS**: Configured the backend to safely allow requests from your frontend (Port 3000).
- **Dependencies**: Created global shortcuts for `get_db` and `get_current_user`.

---

## 🛠️ 6. How to Run
```powershell
# 1. Activate Virtual Environment
.\venv\Scripts\activate

# 2. Go to Backend folder
cd Backend

# 3. Start the server
uvicorn app.main:app --reload
```

---

## 📝 7. Next Steps
1. **Implement Auth Routes**: Create Login and Registration endpoints.
2. **Product API**: Build CRUD operations to manage the catalogue.
3. **Admin Dashboard**: Start wiring up the backend to the admin UI.
