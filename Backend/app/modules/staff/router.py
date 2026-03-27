from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List
from app.infrastructure.database import get_db
from app.modules.staff import schemas, service, repository as staff_repo
from app.shared.dependencies import get_current_user

router = APIRouter()

@router.get("/profile/me", response_model=schemas.EmployeeProfileResponse)
def get_my_profile(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    profile = staff_repo.get_employee_profile_by_user(db, current_user.id)
    if not profile:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Employee profile not found")
    return profile

@router.post("/", response_model=schemas.UserStaffResponse, status_code=status.HTTP_201_CREATED)
def create_staff(
    staff_data: schemas.StaffCreate,
    db: Session = Depends(get_db),
):
    return service.create_staff_user(db, staff_data)

@router.get("/", response_model=List[schemas.UserStaffResponse])
def get_all_staff(
    db: Session = Depends(get_db),
):
    return service.get_all_staff_profiles(db)

@router.get("/{user_id}", response_model=schemas.UserStaffResponse)
def get_staff_by_id(
    user_id: int,
    db: Session = Depends(get_db),
):
    member = staff_repo.get_staff_user_by_id(db, user_id)
    if not member:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Staff member not found")
    return member

@router.put("/{user_id}", response_model=schemas.UserStaffResponse)
def update_staff(
    user_id: int,
    update_data: schemas.StaffUpdate,
    db: Session = Depends(get_db),
):
    return service.update_staff(db, user_id, update_data)

@router.delete("/{user_id}")
def delete_staff(
    user_id: int,
    db: Session = Depends(get_db),
):
    return service.delete_staff(db, user_id)

@router.post("/attendance", response_model=schemas.AttendanceResponse)
def mark_attendance(
    attendance_data: schemas.AttendanceCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return service.mark_my_attendance(db, current_user.id, attendance_data.status)

@router.get("/attendance/me", response_model=List[schemas.AttendanceResponse])
def get_my_attendance(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return service.get_my_attendance(db, current_user.id)

@router.get("/finance/me", response_model=schemas.FinanceOverview)
def get_my_finance(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return service.get_my_finance(db, current_user.id)
