from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List
from datetime import date
from app.infrastructure.database import get_db
from app.modules.staff import schemas, service
from app.shared.dependencies import get_current_user

router = APIRouter()

@router.get("/", response_model=List[schemas.AttendanceResponse])
def list_attendance(
    date: date,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    # This calls the v2 version which returns objects that match the schema
    return service.get_all_attendance_v2(db, date)

@router.post("/", response_model=schemas.AttendanceResponse)
def create_attendance(
    data: schemas.AttendanceAdminCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return service.create_attendance(db, data)

@router.patch("/{attendance_id}", response_model=schemas.AttendanceResponse)
def update_attendance(
    attendance_id: int,
    data: schemas.AttendanceUpdate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return service.update_attendance(db, attendance_id, data)

@router.delete("/{attendance_id}")
def delete_attendance(
    attendance_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    return service.delete_attendance(db, attendance_id)
