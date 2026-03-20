# Central import for all models to ensure they are registered with SQLAlchemy's Base
from app.domains.users.models import User
from app.domains.roles.models import Role
from app.domains.catalogue.models import Product
from app.domains.enquiries.models import Enquiry
from app.domains.staff.models import EmployeeProfile, Attendance, Transaction
from app.domains.custom_orders.models import CustomOrder
