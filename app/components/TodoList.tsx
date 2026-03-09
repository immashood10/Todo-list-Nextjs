"use client";

import TodoItem from "./TodoItem";

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

interface Props {
  todos: Todo[];
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export default function TodoList({ todos, onDelete, onToggle }: Props) {
  if (todos.length === 0) {
    return <p className="text-center text-gray-500">No todos yet. Add one!</p>;
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          text={todo.title}
          completed={todo.completed}
          onDelete={() => onDelete(todo._id)}
          onToggle={() => onToggle(todo._id)}
        />
      ))}
    </div>
  );
}
