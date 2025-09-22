import api from "./api";
import type { User } from "../types/User";

export const getUsers = async () => {
  const response = await api.get<User[]>("/users");
  return response.data;
};

export const addUser = async (user: Omit<User, "id">) => {
  const response = await api.post("/users", user);
  return response.data;
};

export const updateUser = async (id: number, user: Omit<User, "id">) => {
  const response = await api.put(`/users/${id}`, user);
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
