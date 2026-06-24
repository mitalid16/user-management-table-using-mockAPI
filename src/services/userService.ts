import type { User } from "../components/types/user.types";

const API_URL =
  "https://6a39333164a2d82692239765.mockapi.io/users/users";

export const getUsers = async (): Promise<User[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};

export const createUser = async (
  user: Omit<User, "id">
): Promise<User> => {
  const response = await fetch(
    "https://6a39333164a2d82692239765.mockapi.io/users",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(user),
    }
  );

  const data =
    await response.json();

  console.log(
    "MOCKAPI RESPONSE",
    data
  );

  return data;
};

export const updateUser = async (
  id: string,
  user: User
): Promise<User> => {
  const response = await fetch(
    `${API_URL}/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  return response.json();
};

export const deleteUser = async (
  id: string
): Promise<void> => {
  const response = await fetch(
    `${API_URL}/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }
};