# 👕 Fusion SportsWear - Industry Grade E-Commerce Platform

Fusion SportsWear is a full-stack manufacturing and institutional sales platform. It features a premium, interactive frontend for institutional clients and a robust, domain-driven FastAPI backend.

## 🚀 Key Features

- **Domain-Driven Design (DDD)**: Scalable backend architecture.
- **Role-Based Access Control (RBAC)**: Secure access for Admin, Staff, and Customers.
- **Product Catalogue**: Real-time product listing with category filtering.
- **Institutional Enquiries**: Direct enquiry system for bulk orders.
- **Secure Authentication**: JWT-based auth with password hashing.

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Axios.
- **Backend**: FastAPI, SQLAlchemy (MySQL), Pydantic, Alembic.
- **Database**: MySQL.

## 📦 Setup Instructions

### 1. Prerequisites
- Python 3.10+
- Node.js 18+
- MySQL Server

### 2. Backend Setup
```powershell
# Navigate to Backend
cd Backend

# Create/Activate Virtual Environment
python -m venv venv
.\venv\Scripts\activate

# Install Dependencies
pip install -r requirements.txt

# Run Migrations (Optional if DB exists)
alembic upgrade head

# Seed Initial Data
python seed_data.py

# Start Server
uvicorn app.main:app --reload
```

### 3. Frontend Setup
```powershell
# Navigate to Frontend
cd Frontend

# Install Dependencies
npm install

# Start Dev Server
npm run dev
```

## 📂 Project Structure

- `/Backend`: FastAPI application, models, and business logic.
- `/Frontend`: React components, hooks, and UI pages.

## 📄 License
This project is licensed under the MIT License.
