# 🎨 Fusion SportsWear - Frontend Setup Guide

This document describes the steps for setting up and running the Fusion SportsWear React frontend application.

## 📋 Prerequisites
- **Node.js**: 18.x (LTS) or higher
- **Package Manager**: `npm` (v9+) or `yarn`

---

## 🛠️ 1. Installation & Environment

1. **Navigate to the frontend** from the project root:
```powershell
cd FusionSportsWear/Frontend
```

2. **Install Dependencies**:
```powershell
npm install
```

3. **Environment Setup** (Optional):
The frontend is configured to connect to `http://localhost:8000` by default. If your backend is running elsewhere, update the `src/services/api.js` base URL.

---

## 🚀 2. Running for Development

To start the Vite development server with hot-module replacement (HMR):
```powershell
npm run dev
```
The application will be available at: **http://localhost:5173**

---

## 📂 3. Project Structure & Design

The frontend is built for high-performance and a premium visual identity:
- **`src/pages`**: 
    - **`WhatWeServe.jsx`**: High-impact, full-screen Apple/Nike style scroll experience.
    - **`Home.jsx`**: Focused on "In-House Infrastructure" and manufacturing transparency.
    - **`Catalogue.jsx`**: Modern, searchable product listing.
- **`src/components/common`**: Shared UI elements like Navbar, Footer, and SectionWrappers.
- **`src/hooks`**: Custom React hooks for authentication (`useAuth`) and API interaction.

---

## 🎨 4. Design Guidelines

We use a **Sky Blue & Slate** professional design system:
- **Primary Color**: `#0EA5E9` (Sky Blue 500)
- **Typography**: Inter / Outfit (Modern Sans Serif)
- **Animations**: `framer-motion` for hardware-accelerated transitions.
- **Components**: Rounded corners (`rounded-2xl`, `rounded-3xl`) and soft glassmorphism.

---

## 📦 5. Building for Production

To create an optimized production bundle:
```powershell
npm run build
```
The output will be generated in the `dist/` directory.

---
© 2026 Fusion Sports Wear UI/UX Team.
