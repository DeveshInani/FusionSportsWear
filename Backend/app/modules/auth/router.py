from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.infrastructure.database import get_db
from app.modules.auth.schemas import LoginRequest, SignupRequest, AuthResponse
from app.modules.auth.service import authenticate_user
from app.modules.users.service import create_user, get_user_by_email

router = APIRouter()

@router.post("/signup", response_model=AuthResponse)
def signup(user_data: SignupRequest, db: Session = Depends(get_db)):
    db_user = get_user_by_email(db, user_data.email)
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    return create_user(db, user_data)

@router.post("/login", response_model=AuthResponse)
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    auth_data = authenticate_user(db, login_data)
    if not auth_data:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    return auth_data
