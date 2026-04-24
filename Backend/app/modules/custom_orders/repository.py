from sqlalchemy.orm import Session
from app.modules.custom_orders.models import CustomOrder

def create_custom_order(db: Session, user_id: int, order_data: dict):
    db_order = CustomOrder(
        user_id=user_id,
        **order_data
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

def get_orders_by_user(db: Session, user_id: int):
    return db.query(CustomOrder).filter(CustomOrder.user_id == user_id).order_by(CustomOrder.created_at.desc()).all()

def get_all_orders(db: Session):
    orders = db.query(CustomOrder).join(CustomOrder.user).order_by(CustomOrder.created_at.desc()).all()
    # Add customer_name to each order
    for order in orders:
        order.customer_name = order.user.name
        order.customer_email = order.user.email
    return orders

def update_order_status(db: Session, order_id: int, status: str, admin_note: str = None):
    db_order = db.query(CustomOrder).filter(CustomOrder.id == order_id).first()
    if db_order:
        db_order.status = status
        db_order.admin_note = admin_note
        db.commit()
        db.refresh(db_order)
    return db_order
