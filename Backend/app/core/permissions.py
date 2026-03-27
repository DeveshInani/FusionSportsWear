from typing import List
from fastapi import Depends, HTTPException, status
from app.shared.dependencies import get_current_active_user
from app.modules.users.models import User

class RoleChecker:
    def __init__(self, allowed_roles: List[str]):
        self.allowed_roles = allowed_roles

    def __call__(self, user: User = Depends(get_current_active_user)):
        if not user.role or user.role.name not in self.allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have the necessary permissions to perform this action"
            )
        return True

# Example predefined checkers
is_admin = RoleChecker(["admin"])
is_staff = RoleChecker(["admin", "staff"])
