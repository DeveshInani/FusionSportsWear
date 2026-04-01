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

# Attendance Admin Operations

def get_all_attendance_v2(db: Session, target_date: date):
    from app.modules.staff.models import Attendance, EmployeeProfile
    from app.modules.users.models import User
    
    query = db.query(
        Attendance.id,
        Attendance.employee_id,
        User.id.label("staff_id"),
        User.name.label("staff_name"),
        EmployeeProfile.designation.label("position"),
        Attendance.date,
        Attendance.status,
        Attendance.check_in,
        Attendance.check_out,
        Attendance.created_at
    ).join(EmployeeProfile, Attendance.employee_id == EmployeeProfile.id)\
     .join(User, EmployeeProfile.user_id == User.id)\
     .filter(Attendance.date == target_date)
    
    return query.all()

def create_attendance(db: Session, data):
    from app.modules.staff.models import Attendance, EmployeeProfile
    from app.modules.users.models import User
    
    # staff_id is user_id in the frontend
    profile = db.query(EmployeeProfile).filter(EmployeeProfile.user_id == data.staff_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Staff member profile not found")
        
    # Check if attendance already exists for this staff on this date
    db_att = db.query(Attendance).filter(
        Attendance.employee_id == profile.id,
        Attendance.date == data.date
    ).first()

    if db_att:
        # Update existing record
        db_att.status = data.status
        db_att.check_in = data.check_in
        db_att.check_out = data.check_out
    else:
        # Create new record
        db_att = Attendance(
            employee_id=profile.id,
            date=data.date,
            status=data.status,
            check_in=data.check_in,
            check_out=data.check_out
        )
        db.add(db_att)
    
    db.commit()
    db.refresh(db_att)
    
    # Return formatted response
    user = db.query(User).filter(User.id == data.staff_id).first()
    return {
        **db_att.__dict__,
        "staff_id": user.id,
        "staff_name": user.name,
        "position": profile.designation
    }

def update_attendance(db: Session, attendance_id: int, data):
    from app.modules.staff.models import Attendance, EmployeeProfile
    from app.modules.users.models import User
    
    db_att = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if not db_att:
        raise HTTPException(status_code=404, detail="Attendance record not found")
        
    for field, value in data.model_dump(exclude_unset=True).items():
        if hasattr(db_att, field):
            setattr(db_att, field, value)
        
    db.commit()
    db.refresh(db_att)
    
    profile = db.query(EmployeeProfile).filter(EmployeeProfile.id == db_att.employee_id).first()
    user = db.query(User).filter(User.id == profile.user_id).first()
    
    return {
        **db_att.__dict__,
        "staff_id": user.id,
        "staff_name": user.name,
        "position": profile.designation
    }

def delete_attendance(db: Session, attendance_id: int):
    from app.modules.staff.models import Attendance
    db.query(Attendance).filter(Attendance.id == attendance_id).delete()
    db.commit()
    return {"message": "Success"}
