from sqlalchemy import func
from sqlalchemy.orm import Session
from app.modules.users.models import User
from app.modules.roles.models import Role # Import Role
from app.modules.auth.schemas import SignupRequest
from app.modules.users.schemas import UserUpdate
from app.core.security import hash_password

def normalize_email(email: str) -> str:
    return email.strip().lower()


def get_user_by_email(db: Session, email: str):
    email = normalize_email(email)
    return db.query(User).filter(func.lower(User.email) == email).first()

def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.id == user_id).first()

def create_user(db: Session, user_data: SignupRequest):
    hashed_pwd = hash_password(user_data.password)
    normalized_email = normalize_email(user_data.email)
    
    # Handle default role
    role_id = user_data.role_id
    if not role_id or role_id == 0:
        customer_role = db.query(Role).filter(Role.name == "customer").first()
        if customer_role:
            role_id = customer_role.id

    db_user = User(
        name=user_data.name,
        email=normalized_email,
        hashed_password=hashed_pwd,
        role_id=role_id
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def update_user(db: Session, user_id: int, user_data: UserUpdate):
    db_user = db.query(User).filter(User.id == user_id).first()
    if not db_user:
        return None
    
    update_data = user_data.model_dump(exclude_unset=True)
    if 'password' in update_data:
        update_data['hashed_password'] = hash_password(update_data.pop('password'))

    if 'email' in update_data:
        update_data['email'] = normalize_email(update_data['email'])
    
    for field, value in update_data.items():
        setattr(db_user, field, value)
    
    db.commit()
    db.refresh(db_user)
    return db_user
