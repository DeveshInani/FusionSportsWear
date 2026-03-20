from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ProductBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None
    category: Optional[str] = None
    group: Optional[str] = None # 'sports' or 'uniform'
    price: Optional[float] = None
    sku: Optional[str] = None
    stock: int = 0
    is_active: bool = True
    image_url: Optional[str] = None
    pdf_url: Optional[str] = None

class ProductCreate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
