from datetime import datetime
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from app.core.security import MAX_PASSWORD_LENGTH

class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    address: Optional[str] = None

class UserCreate(UserBase):
    password: str
    role_id: Optional[int] = None

    @field_validator("password")
    @classmethod
    def validate_password_length(cls, value: str) -> str:
        if len(value.encode("utf-8")) > MAX_PASSWORD_LENGTH:
            raise ValueError(f"Password must be at most {MAX_PASSWORD_LENGTH} bytes long")
        return value

class UserUpdate(UserBase):
    password: Optional[str] = None

    @field_validator("password")
    @classmethod
    def validate_password_length(cls, value: Optional[str]) -> Optional[str]:
        if value is not None and len(value.encode("utf-8")) > MAX_PASSWORD_LENGTH:
            raise ValueError(f"Password must be at most {MAX_PASSWORD_LENGTH} bytes long")
        return value

class UserResponse(UserBase):
    id: int
    is_active: bool
    role_id: Optional[int]
    role: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    @field_validator("role", mode="before")
    @classmethod
    def get_role_name(cls, v):
        if v and hasattr(v, "name"):
            return v.name
        return v

    class Config:
        from_attributes = True
