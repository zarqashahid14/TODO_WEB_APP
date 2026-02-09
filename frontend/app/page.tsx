"use client";

import { useEffect, useState } from "react";
import { Todo } from "@/lib/types";
import { createTodo, getTodos, toggleTodoCompletion, updateTodo, deleteTodo } from "../lib/todoapi";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    setIsLoading(true);
    setError("");
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load todos");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTodo = async (title: string) => {
    const newTodo = await createTodo({ title, completed: false });
    setTodos([newTodo, ...todos]);
  };

  const handleToggleTodo = async (id: string) => {
    const updatedTodo = await toggleTodoCompletion(id);
    setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)));
  };

  const handleUpdateTodo = async (id: string, title: string) => {
    const updatedTodo = await updateTodo(id, { title });
    setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)));
  };

  const handleDeleteTodo = async (id: string) => {
    await deleteTodo(id);
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Todo List</h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          <TodoForm onSubmit={handleCreateTodo} />

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12 text-gray-500">Loading todos...</div>
          ) : (
            <TodoList
              todos={todos}
              onToggle={handleToggleTodo}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
            />
          )}
        </div>
      </div>
    </main>
  );
}
