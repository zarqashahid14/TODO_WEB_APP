from typing import List
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.todo import Todo
from app.schemas.todo import TodoCreate, TodoUpdate


def create_todo(db: Session, todo_data: TodoCreate) -> Todo:
    """
    Create a new todo item.

    Args:
        db: Database session
        todo_data: Todo creation data

    Returns:
        Created todo instance
    """
    db_todo = Todo(
        title=todo_data.title,
        completed=todo_data.completed,
    )
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo


def get_todos(db: Session) -> List[Todo]:
    """
    Retrieve all todos ordered by creation date (newest first).

    Args:
        db: Database session

    Returns:
        List of all todos
    """
    return db.query(Todo).order_by(Todo.created_at.desc()).all()


def get_todo(db: Session, todo_id: UUID) -> Todo | None:
    """
    Retrieve a single todo by ID.

    Args:
        db: Database session
        todo_id: UUID of the todo to retrieve

    Returns:
        Todo instance if found, None otherwise
    """
    return db.query(Todo).filter(Todo.id == todo_id).first()


def update_todo(db: Session, todo_id: UUID, todo_data: TodoUpdate) -> Todo | None:
    """
    Update an existing todo.

    Args:
        db: Database session
        todo_id: UUID of the todo to update
        todo_data: Todo update data

    Returns:
        Updated todo instance if found, None otherwise
    """
    db_todo = get_todo(db, todo_id)
    if not db_todo:
        return None

    update_data = todo_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_todo, field, value)

    db.commit()
    db.refresh(db_todo)
    return db_todo


def toggle_completion(db: Session, todo_id: UUID) -> Todo | None:
    """
    Toggle the completion status of a todo.

    Args:
        db: Database session
        todo_id: UUID of the todo to toggle

    Returns:
        Updated todo instance if found, None otherwise
    """
    db_todo = get_todo(db, todo_id)
    if not db_todo:
        return None

    db_todo.completed = not db_todo.completed
    db.commit()
    db.refresh(db_todo)
    return db_todo


def delete_todo(db: Session, todo_id: UUID) -> bool:
    """
    Delete a todo permanently.

    Args:
        db: Database session
        todo_id: UUID of the todo to delete

    Returns:
        True if deleted, False if not found
    """
    db_todo = get_todo(db, todo_id)
    if not db_todo:
        return False

    db.delete(db_todo)
    db.commit()
    return True
