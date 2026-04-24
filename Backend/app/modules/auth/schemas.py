from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from app.core.security import MAX_PASSWORD_LENGTH

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

    @field_validator("password")
    @classmethod
    def validate_password_length(cls, value: str) -> str:
        if len(value.encode("utf-8")) > MAX_PASSWORD_LENGTH:
            raise ValueError(f"Password must be at most {MAX_PASSWORD_LENGTH} bytes long")
        return value

class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    role_id: Optional[int] = None

    @field_validator("password")
    @classmethod
    def validate_password_length(cls, value: str) -> str:
        if len(value.encode("utf-8")) > MAX_PASSWORD_LENGTH:
            raise ValueError(f"Password must be at most {MAX_PASSWORD_LENGTH} bytes long")
        return value

class AuthResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None
    role_id: Optional[int]
    role: Optional[str] = None
    access_token: Optional[str] = None

    @field_validator("role", mode="before")
    @classmethod
    def get_role_name(cls, v):
        if v and hasattr(v, "name"):
            return v.name
        return v

    class Config:
        from_attributes = True
