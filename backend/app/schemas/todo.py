from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, Field, field_validator


class TodoBase(BaseModel):
    """Base schema with common todo attributes."""

    title: str = Field(..., min_length=1, max_length=500, description="Todo title")
    completed: bool = Field(default=False, description="Completion status")

    @field_validator("title")
    @classmethod
    def title_must_not_be_empty(cls, v: str) -> str:
        """Validate that title is not empty after trimming."""
        if not v.strip():
            raise ValueError("Title cannot be empty or whitespace only")
        return v.strip()


class TodoCreate(TodoBase):
    """Schema for creating a new todo."""

    pass


class TodoUpdate(BaseModel):
    """Schema for updating an existing todo (all fields optional)."""

    title: str | None = Field(None, min_length=1, max_length=500)
    completed: bool | None = None

    @field_validator("title")
    @classmethod
    def title_must_not_be_empty(cls, v: str | None) -> str | None:
        """Validate that title is not empty after trimming if provided."""
        if v is not None and not v.strip():
            raise ValueError("Title cannot be empty or whitespace only")
        return v.strip() if v else None


class TodoResponse(TodoBase):
    """Schema for todo responses (includes all fields)."""

    id: UUID
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
