"use client";

import { FormEvent, useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";

interface TodoFormProps {
  onSubmit: (title: string) => Promise<void>;
}

export default function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Title cannot be empty");
      return;
    }

    if (trimmedTitle.length > 500) {
      setError("Title cannot exceed 500 characters");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(trimmedTitle);
      setTitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create todo");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            maxLength={500}
            disabled={isSubmitting}
            error={error}
          />
        </div>
        <Button type="submit" disabled={isSubmitting || !title.trim()}>
          {isSubmitting ? "Adding..." : "Add Todo"}
        </Button>
      </div>
    </form>
  );
}
