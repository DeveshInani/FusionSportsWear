from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class CustomOrderBase(BaseModel):
    garment_type: str
    garment_color: str
    design_image: str
    quantity: Optional[int] = None
    purpose: Optional[str] = None
    material: Optional[str] = None
    notes: Optional[str] = None

class CustomOrderCreate(CustomOrderBase):
    pass

class CustomOrderUpdateStatus(BaseModel):
    status: str # approved, rejected
    admin_note: Optional[str] = None

class CustomOrderResponse(CustomOrderBase):
    id: int
    user_id: int
    status: str
    admin_note: Optional[str] = None
    customer_name: Optional[str] = None
    customer_email: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
