from fastapi import APIRouter
from app.api.v1.endpoints import todos

api_router = APIRouter()

# Include endpoint routers
api_router.include_router(todos.router, prefix="/todos", tags=["todos"])
