import type { User } from "../components/types/user.types";

const STORAGE_KEY = "users";

export const getUsers = (): User[] => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};