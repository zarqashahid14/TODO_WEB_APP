from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api.deps import get_db_session
from app.schemas.todo import TodoCreate, TodoUpdate, TodoResponse
from app.services import todo as todo_service

router = APIRouter()


@router.post("", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
def create_todo(
    todo_data: TodoCreate,
    db: Session = Depends(get_db_session),
) -> TodoResponse:
    """
    Create a new todo item.

    Args:
        todo_data: Todo creation data
        db: Database session

    Returns:
        Created todo
    """
    db_todo = todo_service.create_todo(db, todo_data)
    return TodoResponse.model_validate(db_todo)


@router.get("", response_model=List[TodoResponse])
def get_todos(
    db: Session = Depends(get_db_session),
) -> List[TodoResponse]:
    """
    Retrieve all todos.

    Args:
        db: Database session

    Returns:
        List of all todos
    """
    todos = todo_service.get_todos(db)
    return [TodoResponse.model_validate(todo) for todo in todos]


@router.get("/{todo_id}", response_model=TodoResponse)
def get_todo(
    todo_id: UUID,
    db: Session = Depends(get_db_session),
) -> TodoResponse:
    """
    Retrieve a single todo by ID.

    Args:
        todo_id: UUID of the todo
        db: Database session

    Returns:
        Todo if found

    Raises:
        HTTPException: 404 if todo not found
    """
    db_todo = todo_service.get_todo(db, todo_id)
    if not db_todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Todo with id {todo_id} not found",
        )
    return TodoResponse.model_validate(db_todo)


@router.put("/{todo_id}", response_model=TodoResponse)
def update_todo(
    todo_id: UUID,
    todo_data: TodoUpdate,
    db: Session = Depends(get_db_session),
) -> TodoResponse:
    """
    Update an existing todo.

    Args:
        todo_id: UUID of the todo
        todo_data: Todo update data
        db: Database session

    Returns:
        Updated todo

    Raises:
        HTTPException: 404 if todo not found
    """
    db_todo = todo_service.update_todo(db, todo_id, todo_data)
    if not db_todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Todo with id {todo_id} not found",
        )
    return TodoResponse.model_validate(db_todo)


@router.patch("/{todo_id}/toggle", response_model=TodoResponse)
def toggle_todo_completion(
    todo_id: UUID,
    db: Session = Depends(get_db_session),
) -> TodoResponse:
    """
    Toggle the completion status of a todo.

    Args:
        todo_id: UUID of the todo
        db: Database session

    Returns:
        Updated todo

    Raises:
        HTTPException: 404 if todo not found
    """
    db_todo = todo_service.toggle_completion(db, todo_id)
    if not db_todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Todo with id {todo_id} not found",
        )
    return TodoResponse.model_validate(db_todo)


@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(
    todo_id: UUID,
    db: Session = Depends(get_db_session),
) -> None:
    """
    Delete a todo permanently.

    Args:
        todo_id: UUID of the todo
        db: Database session

    Raises:
        HTTPException: 404 if todo not found
    """
    deleted = todo_service.delete_todo(db, todo_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Todo with id {todo_id} not found",
        )
