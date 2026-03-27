from sqlalchemy.orm import Session
from app.modules.staff import repository as staff_repo
from app.modules.users.service import get_user_by_email
from app.modules.users.models import User
from app.modules.roles.models import Role
from app.modules.staff.schemas import StaffCreate, FinanceOverview
from app.core.security import hash_password
from datetime import date
from fastapi import HTTPException

def create_staff_user(db: Session, staff_data: StaffCreate):
    # Check if email exists
    if get_user_by_email(db, staff_data.email):
        raise HTTPException(status_code=400, detail="Email already registered")

    # Get or create 'staff' role
    role = db.query(Role).filter(Role.name == "staff").first()
    if not role:
        role = Role(name="staff", description="Staff Member")
        db.add(role)
        db.commit()
        db.refresh(role)

    # Create Base User directly
    hashed_pwd = hash_password(staff_data.password)
    new_user = User(
        name=staff_data.name,
        email=staff_data.email,
        hashed_password=hashed_pwd,
        role_id=role.id,
        is_active=True
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Create Employee Profile
    staff_repo.create_employee_profile(
        db=db,
        user_id=new_user.id,
        designation=staff_data.designation,
        team_name=staff_data.team_name,
        daily_wage=staff_data.daily_wage
    )

    # Return user with relationships loaded
    return db.query(User).filter(User.id == new_user.id).first()

def get_all_staff_profiles(db: Session):
    return staff_repo.get_all_staff(db)

def mark_my_attendance(db: Session, user_id: int, status: str):
    profile = staff_repo.get_employee_profile_by_user(db, user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Employee profile not found")
    return staff_repo.mark_attendance(db, profile.id, status, date.today())

def get_my_attendance(db: Session, user_id: int):
    profile = staff_repo.get_employee_profile_by_user(db, user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Employee profile not found")
    today = date.today()
    return staff_repo.get_employee_attendance(db, profile.id, today.year, today.month)

def get_my_finance(db: Session, user_id: int) -> FinanceOverview:
    profile = staff_repo.get_employee_profile_by_user(db, user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Employee profile not found")

    today = date.today()
    attendances = staff_repo.get_employee_attendance(db, profile.id, today.year, today.month)

    days_worked = 0
    for att in attendances:
        if att.status.lower() == "present":
            days_worked += 1
        elif att.status.lower() == "half-day":
            days_worked += 0.5

    total_earned = days_worked * profile.daily_wage

    transactions = staff_repo.get_employee_transactions(db, profile.id)
    total_advanced = sum([t.amount for t in transactions if t.transaction_type.lower() == "advance"])

    return FinanceOverview(
        total_earned_month=total_earned,
        total_advanced_month=total_advanced,
        net_payable_month=total_earned - total_advanced,
        recent_transactions=transactions
    )

def update_staff(db: Session, user_id: int, update_data):
    result = staff_repo.update_staff_member(db, user_id, update_data.model_dump(exclude_unset=True))
    if not result:
        raise HTTPException(status_code=404, detail="Staff member not found")
    return result

def delete_staff(db: Session, user_id: int):
    deleted = staff_repo.delete_staff_member(db, user_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Staff member not found")
    return {"message": "Staff member deleted successfully"}
