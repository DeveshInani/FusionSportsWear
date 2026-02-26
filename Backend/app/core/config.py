import os
from pydantic_settings import BaseSettings

# Get path to root (config.py -> core -> app -> Backend -> root)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
ENV_FILE = os.path.join(BASE_DIR, ".env")

class Settings(BaseSettings):
    APP_NAME: str = "Fusion SportsWear API"
    VERSION: str = "1.0.0"
    ENV: str = "development"
    
    # CORS
    CORS_ORIGINS: list[str] = ["*"]
    
    # Database
    DB_HOST: str
    DB_PORT: int
    DB_USER: str
    DB_PASSWORD: str
    DB_NAME: str
    DATABASE_URL: str
    
    # Security
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    class Config:
        env_file = ENV_FILE
        extra = "ignore"

settings = Settings()