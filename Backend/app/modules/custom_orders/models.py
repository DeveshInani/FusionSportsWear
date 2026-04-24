from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from app.infrastructure.database import Base

class CustomOrder(Base):
    __tablename__ = "custom_orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    garment_type = Column(String(50), nullable=False) # tshirt, hoodie, etc.
    garment_color = Column(String(20), nullable=False) # hex code
    design_image = Column(Text, nullable=False) # base64 PNG
    quantity = Column(Integer, nullable=True)
    purpose = Column(String(100), nullable=True)
    material = Column(String(100), nullable=True)
    notes = Column(Text, nullable=True)
    status = Column(String(20), default="pending") # pending, approved, rejected
    admin_note = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="custom_orders")
