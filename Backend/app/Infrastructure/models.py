# Central import for all models to ensure they are registered with SQLAlchemy's Base
from app.modules.users.models import User
from app.modules.roles.models import Role
from app.modules.catalogue.models import Product
from app.modules.enquiries.models import Enquiry
from app.modules.staff.models import EmployeeProfile, Attendance, Transaction
from app.modules.custom_orders.models import CustomOrder
