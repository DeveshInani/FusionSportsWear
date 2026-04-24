from sqlalchemy.orm import Session
from app.modules.enquiries import repository as repo
from app.modules.enquiries.schemas import EnquiryCreate
from datetime import datetime

def submit_enquiry(db: Session, enquiry_data: EnquiryCreate):
    return repo.create_enquiry(db, enquiry_data)

def list_enquiries(db: Session, skip: int = 0, limit: int = 100):
    return repo.get_enquiries(db, skip=skip, limit=limit)

def list_user_enquiries(db: Session, user_id: int):
    return repo.get_user_enquiries(db, user_id)

def update_enquiry_status(db: Session, enquiry_id: int, status: str):
    return repo.update_enquiry_status(db, enquiry_id, status)

def update_enquiry_response(db: Session, enquiry_id: int, response: str):
    return repo.update_enquiry_response(db, enquiry_id, response)

def delete_enquiry(db: Session, enquiry_id: int):
    return repo.delete_enquiry(db, enquiry_id)
