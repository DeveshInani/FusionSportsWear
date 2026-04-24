from sqlalchemy.orm import Session
from app.modules.enquiries.models import Enquiry
from app.modules.enquiries.schemas import EnquiryCreate

def create_enquiry(db: Session, enquiry: EnquiryCreate):
    db_enquiry = Enquiry(
        name=enquiry.name,
        email=enquiry.email,
        phone=enquiry.phone,
        message=enquiry.message,
        quantity=enquiry.quantity,
        product_id=enquiry.product_id,
        user_id=enquiry.user_id
    )
    db.add(db_enquiry)
    db.commit()
    db.refresh(db_enquiry)
    return db_enquiry

def get_enquiries(db: Session, skip: int = 0, limit: int = 100):
    enquiries = db.query(Enquiry).offset(skip).limit(limit).all()
    for e in enquiries:
        if e.product:
            e.product_name = e.product.name
            e.product_category = e.product.category
            e.product_group = e.product.group
    return enquiries

def get_user_enquiries(db: Session, user_id: int):
    enquiries = db.query(Enquiry).filter(Enquiry.user_id == user_id).all()
    for e in enquiries:
        if e.product:
            e.product_name = e.product.name
            e.product_category = e.product.category
            e.product_group = e.product.group
    return enquiries

def update_enquiry_status(db: Session, enquiry_id: int, status: str):
    db_enquiry = db.query(Enquiry).filter(Enquiry.id == enquiry_id).first()
    if db_enquiry:
        db_enquiry.status = status
        db.commit()
        db.refresh(db_enquiry)
    return db_enquiry

def update_enquiry_response(db: Session, enquiry_id: int, response: str):
    from datetime import datetime
    db_enquiry = db.query(Enquiry).filter(Enquiry.id == enquiry_id).first()
    if db_enquiry:
        db_enquiry.response = response
        db_enquiry.response_date = datetime.utcnow()
        db_enquiry.status = "responded"
        db.commit()
        db.refresh(db_enquiry)
    return db_enquiry

def delete_enquiry(db: Session, enquiry_id: int):
    db_enquiry = db.query(Enquiry).filter(Enquiry.id == enquiry_id).first()
    if db_enquiry:
        db.delete(db_enquiry)
        db.commit()
    return db_enquiry
