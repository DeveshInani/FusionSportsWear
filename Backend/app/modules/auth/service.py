from sqlalchemy.orm import Session
from app.modules.users.service import get_user_by_email
from app.core.security import verify_password, create_access_token
from app.modules.auth.schemas import LoginRequest

def authenticate_user(db: Session, login_data: LoginRequest):
    email = login_data.email.strip().lower()
    user = get_user_by_email(db, email)
    if not user:
        return None
    if not verify_password(login_data.password, user.hashed_password):
        return None
    
    access_token = create_access_token(subject=user.email)
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role_id": user.role_id,
        "role": user.role.name if user.role else "customer",
        "access_token": access_token
    }
