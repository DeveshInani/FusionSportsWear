# 👕 Fusion SportsWear - Digital Transformation & UI Overhaul

Fusion Sports Wear is a premium, full-stack manufacturing and institutional sales platform. This version features a complete UI/UX overhaul transitioning the brand into a high-end, "Designed for Identity" aesthetic using a **Sky Blue & Slate** design system.

## 🚀 Key Highlights (New in v2.0)

- **Premium "What We Serve" Showcase**: An Apple/Nike-style full-height scroll experience with technical fabric specifications (GSM, Material, Usage).
- **In-House Infrastructure Hub**: Re-engineered Home page focusing on manufacturing transparency and production scale.
- **Dynamic Brand Storytelling**: Infinite marquee-driven social proof for institutional clients and testimonials.
- **Optimized Admin Suite**: Refined management interfaces for Attendance, Enquiries, Staff, and Inventory.

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion (Animations), Axios.
- **Backend**: FastAPI (Python 3.10+), SQLAlchemy (MySQL), Pydantic v2, JWT Security.
- **Database**: MySQL.

## 📦 Setup & Installation

### 1. Prerequisites
- **Python**: 3.10 or higher.
- **Node.js**: 18.x (LTS) or higher.
- **MySQL**: 8.0+ running on `localhost:3306`.

### 2. Backend Setup
```powershell
# 1. Navigate to directory
cd Backend

# 2. Virtual Environment Setup
python -m venv venv
.\venv\Scripts\activate

# 3. Dependency Installation
pip install -r requirements.txt

# 4. Database Configuration
# Ensure your MySQL server has a database named 'fusionsportswear'
# Create a .env file in /Backend with:
# DATABASE_URL=mysql+pymysql://user:password@localhost/fusionsportswear

# 5. Start the FastAPI Server
uvicorn app.main:app --reload
```

### 3. Frontend Setup
```powershell
# 1. Navigate to directory
cd Frontend

# 2. Install Dependencies
npm install

# 3. Start Development Server
npm run dev
```

## 📂 Architecture Overview

- **`/Backend/app`**: Domain-driven modules (Users, Staff, Enquiries, Products).
- **`/Frontend/src/pages`**: Premium landing experiences (`WhatWeServe.jsx`, `Fabrics.jsx`, `Home.jsx`).
- **`/Frontend/src/layouts`**: Scalable dashboard and public layouts.

## 📄 Commit History
This update consolidates the visual identity relocation, manufacturing infrastructure restoration, and the removal of deprecated staff-accessible modules.

---
© 2026 Fusion Sports Wear. All rights reserved.
