from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from enum import Enum

class EnquiryStatus(str, Enum):
    pending = "pending"
    responded = "responded"
    closed = "closed"

class EnquiryBase(BaseModel):
    product_id: Optional[int] = None
    user_id: Optional[int] = None
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: Optional[str] = None
    quantity: int = 1

class EnquiryCreate(EnquiryBase):
    pass

class EnquiryStatusUpdate(BaseModel):
    status: EnquiryStatus

class EnquiryResponseUpdate(BaseModel):
    response: str

class EnquiryResponse(EnquiryBase):
    id: int
    status: EnquiryStatus
    response: Optional[str] = None
    response_date: Optional[datetime] = None
    product_name: Optional[str] = None
    product_category: Optional[str] = None
    product_group: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
