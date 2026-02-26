from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.Infrastructure.database import Base, engine

# Create tables (though you have Alembic, this is safe if they already exist)
# Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    description=f"Backend API for {settings.APP_NAME}",
    version=settings.VERSION
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["Health"])
async def health_check():
    return {
        "status": "online",
        "message": f"{settings.APP_NAME} is running",
        "version": settings.VERSION,
        "env": settings.ENV
    }

# Future: app.include_router(users.router, prefix="/api/v1/users", tags=["Users"])
# Future: app.include_router(auth.router, prefix="/api/v1/auth", tags=["Auth"])
# Future: app.include_router(catalogue.router, prefix="/api/v1/catalogue", tags=["Catalogue"])
