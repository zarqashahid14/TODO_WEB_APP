from typing import Generator
from sqlalchemy.orm import Session
from app.db.session import get_db


def get_db_session() -> Generator[Session, None, None]:
    """Dependency for getting database sessions."""
    yield from get_db()
