from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    role_id: Optional[int] = None

class AuthResponse(BaseModel):
    id: int
    name: str
    email: str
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
