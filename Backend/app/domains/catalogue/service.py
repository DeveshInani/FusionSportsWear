from sqlalchemy.orm import Session
from app.domains.catalogue import repository as repo
from app.domains.catalogue.schemas import ProductCreate

def list_products(db: Session, category: str = None, group: str = None, skip: int = 0, limit: int = 100):
    return repo.get_products(db, skip=skip, limit=limit, category=category, group=group)

def get_product_details(db: Session, product_id: int):
    return repo.get_product(db, product_id)

def add_product(db: Session, product_data: ProductCreate):
    return repo.create_product(db, product_data)
