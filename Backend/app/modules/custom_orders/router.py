from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.infrastructure.database import get_db
from app.shared.dependencies import get_current_user
from app.modules.custom_orders import schemas, service
from app.modules.users.models import User

router = APIRouter()

@router.post("/", response_model=schemas.CustomOrderResponse, status_code=status.HTTP_201_CREATED)
def create_custom_order(
    order_data: schemas.CustomOrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.submit_custom_order(db, current_user.id, order_data)

@router.get("/me", response_model=List[schemas.CustomOrderResponse])
def get_my_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_my_custom_orders(db, current_user.id)

@router.get("/", response_model=List[schemas.CustomOrderResponse])
def get_all_orders(
    db: Session = Depends(get_db),
    # Add dependency for admin check if needed
):
    return service.get_all_custom_orders(db)

@router.put("/{order_id}/status", response_model=schemas.CustomOrderResponse)
def update_order_status(
    order_id: int,
    update_data: schemas.CustomOrderUpdateStatus,
    db: Session = Depends(get_db)
):
    order = service.update_custom_order_status(db, order_id, update_data)
    if not order:
        raise HTTPException(status_code=404, detail="Custom order not found")
    return order
