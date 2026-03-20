from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import date, datetime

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

class AttendanceCreate(BaseModel):
    status: str # Present, Absent, Half-Day

class AttendanceResponse(AttendanceBase):
    id: int
    employee_id: int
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
