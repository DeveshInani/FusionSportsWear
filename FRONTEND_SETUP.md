# Frontend Setup

This guide covers local setup for the React + Vite frontend in `Frontend/`.

## Tech Stack

- React 19
- Vite
- React Router
- Framer Motion
- Axios
- Tailwind CSS
- React Three Fiber and Drei for 3D experiences

## Prerequisites

- Node.js 18+ recommended
- npm installed
- Backend API available locally for full functionality

## Frontend Folder

```powershell
cd Frontend
```

## 1. Install dependencies

```powershell
npm install
```

## 2. Configure environment variables

Create `Frontend/.env` if you want to override defaults.

You can start from `Frontend/.env.example`:

```env
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=Fusion SportsWear
VITE_ENV=development
```

Notes:
- if `VITE_API_URL` is not set, the app falls back to `http://localhost:8000/api/v1`
- the API client is defined in `Frontend/src/services/api.js`

## 3. Run the development server

```powershell
npm run dev
```

The app will usually be available at:
- `http://localhost:5173`

## 4. Build for production

```powershell
npm run build
```

Preview the production build locally:

```powershell
npm run preview
```

## Main Frontend Areas

Public routes:
- `/`
- `/about`
- `/catalogue`
- `/what-we-serve`
- `/our-process`
- `/contact`
- `/design-studio`
- `/login`
- `/signup`

Protected/admin areas:
- `/dashboard/admin`
- `/dashboard/admin/enquiries`
- `/dashboard/admin/staff`
- `/dashboard/admin/custom-orders`
- `/dashboard/admin/attendance`
- `/dashboard/customer`
- `/settings`

## Important Frontend Files

- `Frontend/src/App.jsx`: route definitions
- `Frontend/src/services/api.js`: Axios base client and auth header injection
- `Frontend/src/hooks/useAuth.jsx`: auth state and token persistence
- `Frontend/src/pages/`: page-level UI
- `Frontend/public/assets/3d`: 3D garment and texture assets used by the design studio

## Running Frontend with Backend

For full functionality, run the backend first:

```powershell
cd ..\Backend
.\venv\Scripts\activate
python -m uvicorn app.main:app --reload
```

Then in a separate terminal:

```powershell
cd ..\Frontend
npm run dev
```

## Troubleshooting

### Enquiries or login fail with network errors

Check:
- backend is running on `http://localhost:8000`
- `VITE_API_URL` points to `http://localhost:8000/api/v1`
- browser console is not showing CORS errors

### CORS issues

Update `Backend/.env`:

```env
CORS_ORIGINS=["http://localhost:5173","http://localhost:5174"]
```

Then restart the backend.

### Large assets slow down clone or build

The repository includes large 3D assets under `Frontend/public/assets/3d`.
If the asset set grows further, Git LFS is recommended.

### npm install issues

Try:

```powershell
npm cache verify
npm install
```

If needed, remove `node_modules` and reinstall.
