import api from "./api";

export const getTodos = async () => {
  const res = await api.get("/todos");
  return res.data.data;
};

export const createTodo = async (title: string) => {
  const res = await api.post("/todos", { title });
  return res.data;
};

export const deleteTodo = async (id: string) => {
  const res = await api.delete(`/todos/${id}`);
  return res.data;
};

export const toggleTodo = async (id: string) => {
  const res = await api.patch(`/todos/${id}`);
  return res.data;
};
