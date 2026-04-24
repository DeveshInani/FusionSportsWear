from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.infrastructure.database import Base, engine
from app.infrastructure import models
from app.shared.exceptions import global_exception_handler, AppException
from app.middleware.security import SecurityHeadersMiddleware

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    description=f"Backend API for {settings.APP_NAME}",
    version=settings.VERSION
)

# Register exception handlers
app.add_exception_handler(Exception, global_exception_handler)
app.add_exception_handler(AppException, global_exception_handler)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True if settings.CORS_ORIGINS != ["*"] else False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(SecurityHeadersMiddleware)

@app.get("/", tags=["Health"])
async def health_check():
    return {
        "status": "online",
        "message": f"{settings.APP_NAME} is running",
        "version": settings.VERSION,
        "env": settings.ENV
    }

from app.modules.auth.router import router as auth_router
from app.modules.catalogue.router import router as catalogue_router
from app.modules.enquiries.router import router as enquiry_router
from app.modules.staff.router import router as staff_router
from app.modules.staff.attendance_router import router as attendance_router
from app.modules.custom_orders.router import router as custom_orders_router
from app.modules.users.router import router as users_router

app.include_router(auth_router, prefix="/api/v1/auth", tags=["Auth"])
app.include_router(catalogue_router, prefix="/api/v1/catalogue", tags=["Catalogue"])
app.include_router(enquiry_router, prefix="/api/v1/enquiries", tags=["Enquiries"])
app.include_router(staff_router, prefix="/api/v1/staff", tags=["Staff"])
app.include_router(attendance_router, prefix="/api/v1/attendance", tags=["Attendance"])
app.include_router(custom_orders_router, prefix="/api/v1/custom-orders", tags=["Custom Orders"])
app.include_router(users_router, prefix="/api/v1/users", tags=["Users"])
