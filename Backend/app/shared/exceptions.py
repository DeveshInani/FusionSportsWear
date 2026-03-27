from typing import Any
from fastapi import Request, HTTPException, status
from fastapi.responses import JSONResponse
from app.shared.responses import ErrorResponse

class AppException(Exception):
    def __init__(self, message: str, status_code: int = 400, errors: Any = None):
        self.message = message
        self.status_code = status_code
        self.errors = errors

async def global_exception_handler(request: Request, exc: Exception):
    if isinstance(exc, HTTPException):
        return JSONResponse(
            status_code=exc.status_code,
            content=ErrorResponse(message=exc.detail).model_dump()
        )
    
    if isinstance(exc, AppException):
        return JSONResponse(
            status_code=exc.status_code,
            content=ErrorResponse(message=exc.message, errors=exc.errors).model_dump()
        )
    
    # Fallback for unexpected errors
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content=ErrorResponse(message="An unexpected error occurred").model_dump()
    )