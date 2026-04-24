import os
import sys

# Ensure the project root is on PYTHONPATH when running this script directly.
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

import app.infrastructure.models  # register all ORM models with SQLAlchemy metadata
from sqlalchemy.orm import Session
from app.infrastructure.database import SessionLocal, engine, Base
from app.modules.catalogue.models import Product
from app.modules.users.models import User
from app.modules.enquiries.models import Enquiry
from app.modules.roles.models import Role
from app.core.security import hash_password

# Initialize database
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

def seed_data():
    db = SessionLocal()
    try:

        # Initial Roles
        admin_role = Role(name="admin", description="Full system access")
        staff_role = Role(name="staff", description="Catalogue and enquiry management")
        customer_role = Role(name="customer", description="Standard customer access")
        
        db.add_all([admin_role, staff_role, customer_role])
        db.flush() # To get the IDs

        # Initial products
        products = [
            Product(
                name="Precision Performance Jersey",
                slug="precision-performance-jersey",
                description="Dry-Fit Micro Polyester, ideal for high-intensity sports.",
                category="Jerseys",
                group="sports",
                price=850.0,
                sku="FS-JR-001",
                stock=100,
                image_url="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Elite Track Pants",
                slug="elite-track-pants",
                description="Breathable 4-way stretch fabric for freedom of movement.",
                category="Tracks",
                group="sports",
                price=1100.0,
                sku="FS-TR-002",
                stock=150,
                image_url="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Classic Corporate Polo",
                slug="classic-corporate-polo",
                description="Pique Cotton 240 GSM, premium embroidery available.",
                category="T-Shirts",
                group="uniform",
                price=450.0,
                sku="FS-TS-001",
                stock=200,
                image_url="https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Premium School Hoodie",
                slug="premium-school-hoodie",
                description="Cotton-Fleece 320 GSM, warm and durable.",
                category="Hoodies",
                group="uniform",
                price=1200.0,
                sku="FS-HD-001",
                stock=50,
                image_url="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Executive Formal Shirt",
                slug="executive-formal-shirt",
                description="Easy-iron poly-cotton blend for corporate wear.",
                category="Formal Shirts",
                group="uniform",
                price=950.0,
                sku="FS-SH-003",
                stock=80,
                image_url="https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Premium Cotton Socks",
                slug="premium-cotton-socks",
                description="Combed cotton with reinforced heel and toe.",
                category="Socks",
                group="uniform",
                price=150.0,
                sku="FS-SK-001",
                stock=500,
                image_url="https://images.unsplash.com/photo-1582966772640-8b09ad800017?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Silk Corporate Tie",
                slug="silk-corporate-tie",
                description="100% silk with subtle micro-pattern.",
                category="Ties",
                group="uniform",
                price=650.0,
                sku="FS-TE-001",
                stock=100,
                image_url="https://images.unsplash.com/photo-1589756823851-bc1abc367d26?auto=format&fit=crop&q=80&w=800"
            ),
            Product(
                name="Pro Football Kit",
                slug="pro-football-kit",
                description="Full kit including jersey, shorts, and matching socks.",
                category="Sports Kits",
                group="sports",
                price=2200.0,
                sku="FS-KT-001",
                stock=40,
                image_url="https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&q=80&w=800"
            )
        ]
        
        db.add_all(products)
        
        # Initial Users
        admin_user = User(
            name="Admin User",
            email="admin@fusion.com",
            hashed_password=hash_password("admin123"),
            is_active=True,
            role_id=admin_role.id
        )
        staff_user = User(
            name="Staff User",
            email="staff@fusion.com",
            hashed_password=hash_password("staff123"),
            is_active=True,
            role_id=staff_role.id
        )
        customer_user = User(
            name="Customer User",
            email="customer@fusion.com",
            hashed_password=hash_password("customer123"),
            is_active=True,
            role_id=customer_role.id
        )
        db.add_all([admin_user, staff_user, customer_user])
        
        db.commit()
        print(f"Successfully seeded {len(products)} products and 3 users (admin, staff, customer).")
    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
