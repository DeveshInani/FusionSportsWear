from sqlalchemy import Column, Integer, String, Float, Date, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.infrastructure.database import Base

class EmployeeProfile(Base):
    __tablename__ = "employee_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    designation = Column(String(50), nullable=False)
    team_name = Column(String(50), nullable=True)
    daily_wage = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="employee_profile")
    attendances = relationship("Attendance", back_populates="employee")
    transactions = relationship("Transaction", back_populates="employee")

class Attendance(Base):
    __tablename__ = "attendances"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employee_profiles.id"), nullable=False)
    date = Column(Date, nullable=False)
    status = Column(String(20), default="present") # present, absent, half-day, holiday
    check_in = Column(String(20), nullable=True)
    check_out = Column(String(20), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    employee = relationship("EmployeeProfile", back_populates="attendances")

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employee_profiles.id"), nullable=False)
    amount = Column(Float, nullable=False)
    transaction_type = Column(String(20), nullable=False) # Credit, Advance
    description = Column(String(255), nullable=True)
    date = Column(DateTime, default=datetime.utcnow)

    employee = relationship("EmployeeProfile", back_populates="transactions")
