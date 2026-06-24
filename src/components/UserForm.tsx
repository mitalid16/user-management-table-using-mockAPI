import { useEffect, useState } from "react";
import type { User } from "../components/types/user.types";

interface Props {
  initialData?: User;
  onSubmit: (
    user: Omit<User, "id">
  ) => void;
}

const UserForm = ({
  initialData,
  onSubmit,
}: Props) => {
  const emptyUser = {
    fullName: "",
    email: "",
    role: "Developer",
    department: "",
    phone: "",
    status: "Active" as const,
    joinedOn:
      new Date().toLocaleDateString(),
  };

  const [formData, setFormData] =
    useState(
      initialData
        ? {
            fullName:
              initialData.fullName,
            email: initialData.email,
            role: initialData.role,
            department:
              initialData.department,
            phone: initialData.phone,
            status:
              initialData.status,
            joinedOn:
              initialData.joinedOn,
          }
        : emptyUser
    );

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName:
          initialData.fullName,
        email: initialData.email,
        role: initialData.role,
        department:
          initialData.department,
        phone: initialData.phone,
        status: initialData.status,
        joinedOn:
          initialData.joinedOn,
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (
  e: React.FormEvent
) => {
  e.preventDefault();

  console.log("FORM DATA", formData);

  onSubmit(formData);
};

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-4"
    >
      <input
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Full Name"
        className="border p-2 rounded"
        required
      />

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        className="border p-2 rounded"
        required
      />

      <select
        name="role"
        value={formData.role}
        onChange={handleChange}
        className="border p-2 rounded"
      >
        <option value="Admin">
          Admin
        </option>
        <option value="Manager">
          Manager
        </option>
        <option value="Developer">
          Developer
        </option>
        <option value="Designer">
          Designer
        </option>
      </select>

      <input
        name="department"
        value={formData.department}
        onChange={handleChange}
        placeholder="Department"
        className="border p-2 rounded"
      />

      <input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone"
        className="border p-2 rounded"
      />

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="border p-2 rounded"
      >
        <option value="Active">
          Active
        </option>
        <option value="Inactive">
          Inactive
        </option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded col-span-2"
      >
        {initialData
          ? "Update User"
          : "Save User"}
      </button>
    </form>
  );
};

export default UserForm;