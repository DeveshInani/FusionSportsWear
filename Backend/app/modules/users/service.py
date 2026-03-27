from sqlalchemy.orm import Session
from app.modules.users.models import User
from app.modules.roles.models import Role # Import Role
from app.modules.auth.schemas import SignupRequest
from app.core.security import hash_password

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def create_user(db: Session, user_data: SignupRequest):
    hashed_pwd = hash_password(user_data.password)
    
    # Handle default role
    role_id = user_data.role_id
    if not role_id or role_id == 0:
        customer_role = db.query(Role).filter(Role.name == "customer").first()
        if customer_role:
            role_id = customer_role.id

    db_user = User(
        name=user_data.name,
        email=user_data.email,
        hashed_password=hashed_pwd,
        role_id=role_id
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
