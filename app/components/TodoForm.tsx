"use client";

import { FormEvent, useState } from "react";

interface Props {
  onAdd: (title: string) => Promise<void>;
  loading: boolean;
}

export default function TodoForm({ onAdd, loading }: Props) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onAdd(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
        className="flex-1 border p-2 rounded mr-2"
        disabled={loading}
      />
      <button
        type="submit"
        className="bg-green-500 text-white p-2 rounded disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
