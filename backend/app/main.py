from fastapi import FastAPI
from app.core.security import setup_cors
from app.api.v1.api import api_router
from app.core.config import settings

app = FastAPI(
    title="Todo API",
    description="A simple todo list API",
    version="1.0.0",
    debug=settings.DEBUG,
)

# Setup CORS
setup_cors(app)

# Include API router
app.include_router(api_router, prefix="/api/v1")


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}
