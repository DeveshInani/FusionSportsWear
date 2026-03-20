from sqlalchemy.orm import Session
from app.domains.custom_orders import repository as order_repo
from app.domains.custom_orders.schemas import CustomOrderCreate, CustomOrderUpdateStatus

def submit_custom_order(db: Session, user_id: int, order_data: CustomOrderCreate):
    return order_repo.create_custom_order(db, user_id, order_data.model_dump())

def get_my_custom_orders(db: Session, user_id: int):
    return order_repo.get_orders_by_user(db, user_id)

def get_all_custom_orders(db: Session):
    return order_repo.get_all_orders(db)

def update_custom_order_status(db: Session, order_id: int, update_data: CustomOrderUpdateStatus):
    return order_repo.update_order_status(
        db, 
        order_id, 
        status=update_data.status, 
        admin_note=update_data.admin_note
    )
