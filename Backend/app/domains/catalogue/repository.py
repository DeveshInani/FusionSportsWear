from sqlalchemy.orm import Session
from app.domains.catalogue.models import Product
from app.domains.catalogue.schemas import ProductCreate

def get_product(db: Session, product_id: int):
    return db.query(Product).filter(Product.id == product_id).first()

def get_product_by_slug(db: Session, slug: str):
    return db.query(Product).filter(Product.slug == slug).first()

def get_products(db: Session, skip: int = 0, limit: int = 100, category: str = None, group: str = None):
    query = db.query(Product)
    if category and category != "All":
        query = query.filter(Product.category == category)
    if group:
        query = query.filter(Product.group == group)
    return query.offset(skip).limit(limit).all()

def create_product(db: Session, product: ProductCreate):
    db_product = Product(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product
