# Data Model: Todo CRUD

**Feature**: 001-todo-crud | **Date**: 2026-02-08

## Overview

This document defines the data entities, their attributes, relationships, and validation rules for the Todo CRUD feature. The data model is designed for simplicity and follows the single-user application scope defined in the specification.

## Entities

### Todo

Represents a single task item in the todo list.

**Purpose**: Store user's task information with completion tracking and timestamps.

**Attributes**:

| Attribute    | Type      | Constraints                          | Description                                    |
|-------------|-----------|--------------------------------------|------------------------------------------------|
| id          | UUID      | Primary Key, Auto-generated          | Unique identifier for the todo item            |
| title       | String    | Required, 1-500 chars, Non-empty     | The task description or title                  |
| completed   | Boolean   | Required, Default: false             | Completion status of the todo                  |
| created_at  | DateTime  | Required, Auto-generated (UTC)       | Timestamp when todo was created                |
| updated_at  | DateTime  | Required, Auto-updated (UTC)         | Timestamp when todo was last modified          |

**Validation Rules**:

1. **Title Validation**:
   - Must not be empty or whitespace-only
   - Minimum length: 1 character (after trimming)
   - Maximum length: 500 characters
   - Special characters and emojis allowed
   - Leading/trailing whitespace should be trimmed before storage

2. **Completed Validation**:
   - Must be a boolean value (true/false)
   - Defaults to false on creation
   - Cannot be null

3. **Timestamp Validation**:
   - created_at: Set once on creation, immutable
   - updated_at: Updated automatically on every modification
   - Both stored in UTC timezone
   - ISO 8601 format for API responses

**Indexes**:

- Primary index on `id` (automatic with UUID primary key)
- Index on `created_at` for chronological ordering (optional, for performance)
- No index on `completed` (small dataset, not needed initially)

**State Transitions**:

```
[New Todo]
    ↓
[Incomplete] ←→ [Complete]
    ↓              ↓
[Deleted]      [Deleted]
```

**Business Rules**:

1. A todo can be created with only a title (completed defaults to false)
2. A todo can transition between incomplete and complete states any number of times
3. Editing a todo preserves its completion status unless explicitly changed
4. Deleting a todo is permanent (no soft delete in Phase 2)
5. All todos are independent (no parent-child relationships)

## Relationships

**Current Phase (Phase 2)**: No relationships - single entity model

**Future Considerations** (Out of scope for Phase 2):
- User → Todo (one-to-many): When multi-user support is added
- Category → Todo (many-to-many): If categorization is added
- Tag → Todo (many-to-many): If tagging is added

## Database Schema (PostgreSQL/Neon DB)

### Table: todos

```sql
CREATE TABLE todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(500) NOT NULL CHECK (length(trim(title)) > 0),
    completed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Optional index for performance with large datasets
CREATE INDEX idx_todos_created_at ON todos(created_at DESC);

-- Trigger to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_todos_updated_at
    BEFORE UPDATE ON todos
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

## SQLAlchemy Model (Python)

```python
from datetime import datetime
from uuid import uuid4
from sqlalchemy import Boolean, Column, DateTime, String
from sqlalchemy.dialects.postgresql import UUID
from app.db.base import Base


class Todo(Base):
    """Todo model representing a task item."""

    __tablename__ = "todos"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    title = Column(String(500), nullable=False)
    completed = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime(timezone=True), nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self) -> str:
        return f"<Todo(id={self.id}, title='{self.title[:30]}...', completed={self.completed})>"
```

## Pydantic Schemas (Python)

```python
from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, Field, field_validator


class TodoBase(BaseModel):
    """Base schema with common todo attributes."""
    title: str = Field(..., min_length=1, max_length=500, description="Todo title")
    completed: bool = Field(default=False, description="Completion status")

    @field_validator('title')
    @classmethod
    def title_must_not_be_empty(cls, v: str) -> str:
        """Validate that title is not empty after trimming."""
        if not v.strip():
            raise ValueError('Title cannot be empty or whitespace only')
        return v.strip()


class TodoCreate(TodoBase):
    """Schema for creating a new todo."""
    pass


class TodoUpdate(BaseModel):
    """Schema for updating an existing todo (all fields optional)."""
    title: str | None = Field(None, min_length=1, max_length=500)
    completed: bool | None = None

    @field_validator('title')
    @classmethod
    def title_must_not_be_empty(cls, v: str | None) -> str | None:
        """Validate that title is not empty after trimming if provided."""
        if v is not None and not v.strip():
            raise ValueError('Title cannot be empty or whitespace only')
        return v.strip() if v else None


class TodoResponse(TodoBase):
    """Schema for todo responses (includes all fields)."""
    id: UUID
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
```

## TypeScript Types (Frontend)

```typescript
export interface Todo {
  id: string;  // UUID as string
  title: string;
  completed: boolean;
  created_at: string;  // ISO 8601 datetime string
  updated_at: string;  // ISO 8601 datetime string
}

export interface TodoCreate {
  title: string;
  completed?: boolean;  // Optional, defaults to false
}

export interface TodoUpdate {
  title?: string;
  completed?: boolean;
}
```

## Data Migration Strategy

### Initial Migration (Alembic)

**Migration Name**: `001_create_todos_table`

**Up Migration**:
- Create todos table with all columns
- Add check constraint on title
- Create index on created_at
- Create trigger for updated_at

**Down Migration**:
- Drop trigger
- Drop index
- Drop table

### Future Migrations

When adding new features:
1. User association: Add user_id column (nullable initially for backward compatibility)
2. Categories: Create categories table and junction table
3. Tags: Create tags table and junction table

## Data Seeding (Development/Testing)

**Development Seed Data**:
```python
# Sample todos for development
sample_todos = [
    {"title": "Buy groceries", "completed": False},
    {"title": "Finish project documentation", "completed": True},
    {"title": "Call dentist for appointment", "completed": False},
    {"title": "Review pull requests", "completed": False},
    {"title": "Plan weekend trip", "completed": False},
]
```

**Test Fixtures**:
- Empty todo list (test creation)
- Single todo (test read/update/delete)
- Multiple todos with mixed completion status (test list/filter)
- Todo with maximum length title (test validation)
- Todo with special characters/emojis (test encoding)

## Performance Considerations

**Current Scale (10-100 todos)**:
- No pagination needed
- Simple ORDER BY created_at DESC sufficient
- No caching required
- Single query for list retrieval

**Future Scale (1000+ todos)**:
- Add pagination (LIMIT/OFFSET or cursor-based)
- Consider caching frequently accessed todos
- Add filtering by completion status
- Consider archiving old completed todos

## Data Integrity

**Constraints Enforced**:
- ✅ Primary key uniqueness (UUID)
- ✅ Title non-null and non-empty
- ✅ Completed non-null with default
- ✅ Timestamps non-null with auto-generation

**Application-Level Validation**:
- Title length (1-500 characters)
- Title trimming (remove leading/trailing whitespace)
- Proper datetime handling (UTC timezone)

**No Soft Deletes**: Deleted todos are permanently removed from the database in Phase 2. Future phases may implement soft deletes with a `deleted_at` column if needed.
