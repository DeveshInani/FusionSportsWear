from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.infrastructure.database import get_db
from app.modules.enquiries.schemas import EnquiryResponse, EnquiryCreate, EnquiryStatusUpdate, EnquiryResponseUpdate
from app.modules.enquiries import service
from app.modules.enquiries.models import Enquiry
from app.modules.custom_orders import service as custom_order_service
from app.modules.custom_orders.models import CustomOrder

router = APIRouter()

@router.post("/", response_model=EnquiryResponse, status_code=status.HTTP_201_CREATED)
def submit_enquiry(enquiry: EnquiryCreate, db: Session = Depends(get_db)):
    return service.submit_enquiry(db, enquiry)

@router.get("/", response_model=List[EnquiryResponse])
def get_enquiries(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    return service.list_enquiries(db, skip=skip, limit=limit)

@router.get("/user/{user_id}", response_model=List[EnquiryResponse])
def get_user_enquiries(user_id: int, db: Session = Depends(get_db)):
    return service.list_user_enquiries(db, user_id)

@router.patch("/{enquiry_id}/status", response_model=EnquiryResponse)
def update_enquiry_status(enquiry_id: int, data: EnquiryStatusUpdate, db: Session = Depends(get_db)):
    res = service.update_enquiry_status(db, enquiry_id, data.status)
    if not res:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return res

@router.patch("/{enquiry_id}/response", response_model=EnquiryResponse)
def update_enquiry_response(enquiry_id: int, data: EnquiryResponseUpdate, db: Session = Depends(get_db)):
    res = service.update_enquiry_response(db, enquiry_id, data.response)
    if not res:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return res

@router.delete("/{enquiry_id}")
def delete_enquiry(enquiry_id: int, db: Session = Depends(get_db)):
    res = service.delete_enquiry(db, enquiry_id)
    if not res:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return {"detail": "Enquiry deleted successfully"}

@router.get("/stats/dashboard")
def get_dashboard_stats(db: Session = Depends(get_db)):
    """Get dashboard statistics for admin"""
    # Count pending enquiries
    pending_enquiries = db.query(Enquiry).filter(Enquiry.status == "pending").count()
    
    # Count pending custom orders
    pending_custom_orders = db.query(CustomOrder).filter(CustomOrder.status == "pending").count()
    
    return {
        "pending_enquiries": pending_enquiries,
        "pending_custom_orders": pending_custom_orders
    }
