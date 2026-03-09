"use client";

import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo, toggleTodo } from "../services/todo.service";
import TodoList from "../components/TodoList";
import TodoForm from "../components/TodoForm";

export default function DashboardPage() {
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err: any) {
      setError(err.message || "Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async (title: string) => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await createTodo(title);
      setTodos((prev) => [...prev, res.data]);
      setMessage("Todo added successfully");
    } catch (err: any) {
      setError(err.message || "Could not add todo");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
      setMessage("Todo deleted");
    } catch (err: any) {
      setError(err.message || "Could not delete todo");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id: string) => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await toggleTodo(id);
      setTodos((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      setMessage("Todo updated");
    } catch (err: any) {
      setError(err.message || "Could not toggle todo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl mb-4">Your Todos</h1>
      {message && <p className="text-green-500 mb-2">{message}</p>}
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <TodoForm onAdd={handleAdd} loading={loading} />
      {loading && todos.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <TodoList todos={todos} onDelete={handleDelete} onToggle={handleToggle} />
      )}
    </div>
  );
}
