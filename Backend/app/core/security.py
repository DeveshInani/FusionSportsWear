from datetime import datetime, timedelta
from typing import Any, Union
import bcrypt
from jose import jwt
from passlib.hash import pbkdf2_sha256
from app.core.config import settings

MAX_PASSWORD_LENGTH = 4096
_BCRYPT_PREFIXES = ("$2a$", "$2b$", "$2y$")


def hash_password(password: str) -> str:
    return pbkdf2_sha256.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        if hashed_password.startswith(_BCRYPT_PREFIXES):
            return bcrypt.checkpw(
                plain_password.encode("utf-8"),
                hashed_password.encode("utf-8"),
            )
        return pbkdf2_sha256.verify(plain_password, hashed_password)
    except (TypeError, ValueError):
        # bcrypt raises on inputs longer than 72 bytes; treat that as a failed login.
        return False


def create_access_token(subject: Union[str, Any], expires_delta: timedelta = None) -> str:
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )
    to_encode = {"exp": expire, "sub": str(subject)}
    encoded_jwt = jwt.encode(
        to_encode, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM
    )
    return encoded_jwt
