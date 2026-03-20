from sqlalchemy.orm import Session
from app.domains.staff.models import EmployeeProfile, Attendance, Transaction
from app.domains.users.models import User
from datetime import date
from sqlalchemy import extract

def get_employee_profile_by_user(db: Session, user_id: int):
    return db.query(EmployeeProfile).filter(EmployeeProfile.user_id == user_id).first()

def create_employee_profile(db: Session, user_id: int, designation: str, team_name: str = None, daily_wage: float = 0.0):
    db_profile = EmployeeProfile(
        user_id=user_id,
        designation=designation,
        team_name=team_name,
        daily_wage=daily_wage
    )
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile

def get_all_staff(db: Session):
    # Get all users who have an employee profile
    return db.query(User).join(EmployeeProfile).all()

def mark_attendance(db: Session, employee_id: int, status: str, target_date: date):
    # Check if attendance already marked for this date
    existing = db.query(Attendance).filter(
        Attendance.employee_id == employee_id,
        Attendance.date == target_date
    ).first()
    
    if existing:
        existing.status = status
        db.commit()
        db.refresh(existing)
        return existing

    db_att = Attendance(employee_id=employee_id, date=target_date, status=status)
    db.add(db_att)
    db.commit()
    db.refresh(db_att)
    return db_att

def get_employee_attendance(db: Session, employee_id: int, year: int, month: int):
    return db.query(Attendance).filter(
        Attendance.employee_id == employee_id,
        extract('year', Attendance.date) == year,
        extract('month', Attendance.date) == month
    ).order_by(Attendance.date.desc()).all()

def create_transaction(db: Session, employee_id: int, amount: float, t_type: str, desc: str):
    db_trans = Transaction(
        employee_id=employee_id,
        amount=amount,
        transaction_type=t_type,
        description=desc
    )
    db.add(db_trans)
    db.commit()
    db.refresh(db_trans)
    return db_trans

def get_employee_transactions(db: Session, employee_id: int, limit: int = 10):
    return db.query(Transaction).filter(
        Transaction.employee_id == employee_id
    ).order_by(Transaction.date.desc()).limit(limit).all()

def get_staff_user_by_id(db: Session, user_id: int):
    return db.query(User).join(EmployeeProfile).filter(User.id == user_id).first()

def update_staff_member(db: Session, user_id: int, update_data: dict):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return None
    # Update user-level fields
    if 'name' in update_data and update_data['name'] is not None:
        user.name = update_data['name']
    if 'is_active' in update_data and update_data['is_active'] is not None:
        user.is_active = update_data['is_active']
    # Update profile-level fields
    profile = db.query(EmployeeProfile).filter(EmployeeProfile.user_id == user_id).first()
    if profile:
        if 'designation' in update_data and update_data['designation'] is not None:
            profile.designation = update_data['designation']
        if 'team_name' in update_data:
            profile.team_name = update_data['team_name']
        if 'daily_wage' in update_data and update_data['daily_wage'] is not None:
            profile.daily_wage = update_data['daily_wage']
    db.commit()
    db.refresh(user)
    return user

def delete_staff_member(db: Session, user_id: int):
    profile = db.query(EmployeeProfile).filter(EmployeeProfile.user_id == user_id).first()
    if profile:
        # Delete related records first
        db.query(Attendance).filter(Attendance.employee_id == profile.id).delete()
        db.query(Transaction).filter(Transaction.employee_id == profile.id).delete()
        db.delete(profile)
    user = db.query(User).filter(User.id == user_id).first()
    if user:
        db.delete(user)
    db.commit()
    return True
