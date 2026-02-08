"use client";

import { useState } from "react";
import { Todo } from "@/lib/types";
import Checkbox from "./ui/Checkbox";
import Button from "./ui/Button";
import Input from "./ui/Input";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => Promise<void>;
  onUpdate: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    setIsLoading(true);
    try {
      await onToggle(todo.id);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async () => {
    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      setEditTitle(todo.title);
      setIsEditing(false);
      return;
    }

    if (trimmedTitle === todo.title) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      await onUpdate(todo.id, trimmedTitle);
      setIsEditing(false);
    } catch (err) {
      setEditTitle(todo.title);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this todo?")) {
      return;
    }

    setIsLoading(true);
    try {
      await onDelete(todo.id);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleUpdate();
    } else if (e.key === "Escape") {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <Checkbox checked={todo.completed} onChange={handleToggle} disabled={isLoading} />

      {isEditing ? (
        <div className="flex-1 flex gap-2">
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={500}
            disabled={isLoading}
            autoFocus
          />
          <Button onClick={handleUpdate} disabled={isLoading} variant="primary">
            Save
          </Button>
          <Button
            onClick={() => {
              setEditTitle(todo.title);
              setIsEditing(false);
            }}
            disabled={isLoading}
            variant="secondary"
          >
            Cancel
          </Button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 ${
              todo.completed ? "line-through text-gray-500" : "text-gray-900"
            }`}
          >
            {todo.title}
          </span>
          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
              variant="secondary"
              className="text-sm px-3 py-1"
            >
              Edit
            </Button>
            <Button
              onClick={handleDelete}
              disabled={isLoading}
              variant="danger"
              className="text-sm px-3 py-1"
            >
              Delete
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
