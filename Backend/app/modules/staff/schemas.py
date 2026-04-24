from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List, Any, Union
from datetime import date, datetime
from app.core.security import MAX_PASSWORD_LENGTH

# Employee Profiles
class EmployeeProfileBase(BaseModel):
    designation: str
    team_name: Optional[str] = None
    daily_wage: Optional[float] = 0.0

class EmployeeProfileCreate(EmployeeProfileBase):
    pass

class EmployeeProfileResponse(EmployeeProfileBase):
    id: int
    user_id: int
    created_at: datetime
    class Config:
        from_attributes = True

# Staff User Creation (Admin payload)
class StaffCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    designation: str
    team_name: Optional[str] = None
    daily_wage: Optional[float] = 0.0

    @field_validator("password")
    @classmethod
    def validate_password_length(cls, value: str) -> str:
        if len(value.encode("utf-8")) > MAX_PASSWORD_LENGTH:
            raise ValueError(f"Password must be at most {MAX_PASSWORD_LENGTH} bytes long")
        return value

class StaffUpdate(BaseModel):
    name: Optional[str] = None
    designation: Optional[str] = None
    team_name: Optional[str] = None
    daily_wage: Optional[float] = None
    is_active: Optional[bool] = None

class UserStaffResponse(BaseModel):
    id: int
    name: str
    email: str
    employee_profile: Optional[EmployeeProfileResponse]
    class Config:
        from_attributes = True

# Attendance
class AttendanceBase(BaseModel):
    date: date
    status: str
    check_in: Optional[str] = None
    check_out: Optional[str] = None

class AttendanceCreate(BaseModel):
    status: str # present, absent, half-day

class AttendanceAdminCreate(AttendanceBase):
    staff_id: int

class AttendanceUpdate(BaseModel):
    staff_id: Optional[Any] = None
    status: Optional[str] = None
    date: Optional[Union[date, str]] = None
    check_in: Optional[str] = None
    check_out: Optional[str] = None

class AttendanceResponse(AttendanceBase):
    id: int
    employee_id: int
    staff_id: Optional[int] = None
    staff_name: Optional[str] = None
    position: Optional[str] = None
    created_at: datetime
    class Config:
        from_attributes = True

# Transactions
class TransactionBase(BaseModel):
    amount: float
    transaction_type: str
    description: Optional[str] = None

class TransactionCreate(TransactionBase):
    pass

class TransactionResponse(TransactionBase):
    id: int
    employee_id: int
    date: datetime
    class Config:
        from_attributes = True

# Finance Overview
class FinanceOverview(BaseModel):
    total_earned_month: float
    total_advanced_month: float
    net_payable_month: float
    recent_transactions: List[TransactionResponse]
