import { useState, useEffect } from "react";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";
import UserForm from "../components/UserForm";
import ConfirmModal from "../components/ConfirmModal";
import type { User } from "../components/types/user.types";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../services/userService";


const UserManagement = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showAdd, setShowAdd] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [selectedUser, setSelectedUser] =
    useState<User | null>(null);

  const [viewUser, setViewUser] =
    useState<User | null>(null);



const loadUsers = async () => {
  try {
    const data = await getUsers();

    console.log("USERS FROM API:", data);

    setUsers(data);
  } catch (error) {
    console.error("LOAD ERROR:", error);
  }
};

useEffect(() => {
  loadUsers();
}, []);
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" ||
      user.role === roleFilter;

    const matchesStatus =
      statusFilter === "All" ||
      user.status === statusFilter;

    return (
      matchesSearch &&
      matchesRole &&
      matchesStatus
    );
  });

  const handleDelete = async () => {
  if (!selectedUser) return;

  try {
    await deleteUser(selectedUser.id);

    setUsers((prev) =>
      prev.filter(
        (u) => u.id !== selectedUser.id
      )
    );

    setShowDelete(false);
    setSelectedUser(null);
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-slate-900 text-white p-5 shadow-lg">
        <h2 className="text-xl font-bold mb-8">
          User Admin
        </h2>

        <ul className="space-y-3">
          <li className="bg-blue-600 p-3 rounded-lg cursor-pointer">
            Users
          </li>

          <li className="hover:text-blue-300 cursor-pointer">
            Roles & Permissions
          </li>

          <li className="hover:text-blue-300 cursor-pointer">
            Departments
          </li>

          <li className="hover:text-blue-300 cursor-pointer">
            Projects
          </li>

          <li className="hover:text-blue-300 cursor-pointer">
            Reports
          </li>

          <li className="hover:text-blue-300 cursor-pointer">
            Settings
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">

        <div className="bg-white rounded-xl shadow-md p-6">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">

            <h1 className="text-2xl font-bold text-gray-800">
              Users
            </h1>

            <button
              onClick={() => {
                setSelectedUser(null);
                setShowAdd(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              + Add User
            </button>

          </div>

          {/* Search + Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

            <input
              type="text"
              placeholder="Search users..."
              className="border rounded-lg p-3"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <select
              className="border rounded-lg p-3"
              value={roleFilter}
              onChange={(e) =>
                setRoleFilter(e.target.value)
              }
            >
              <option value="All">
                All Roles
              </option>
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

            <select
              className="border rounded-lg p-3"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
            >
              <option value="All">
                All Status
              </option>
              <option value="Active">
                Active
              </option>
              <option value="Inactive">
                Inactive
              </option>
            </select>

            <button className="border rounded-lg p-3 bg-gray-50">
              Filter
            </button>

          </div>

          {/* User Table */}
          <UserTable
            users={filteredUsers}
            onEdit={(user) => {
              setSelectedUser(user);
              setShowAdd(true);
            }}
            onDelete={(user) => {
              setSelectedUser(user);
              setShowDelete(true);
            }}
            onView={(user) => {
              setViewUser(user);
            }}
          />
        </div>
      </main>

      {/* User Details Drawer */}
      {viewUser && (
        <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl p-6 border-l z-50">

          <div className="flex justify-between mb-5">
            <h2 className="font-bold text-lg">
              User Details
            </h2>

            <button
              onClick={() => setViewUser(null)}
            >
              ✕
            </button>
          </div>

          <div className="space-y-3">
            <p>
              <strong>Name:</strong>{" "}
              {viewUser.fullName}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {viewUser.email}
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {viewUser.role}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {viewUser.department}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {viewUser.phone}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {viewUser.status}
            </p>

            <p>
              <strong>Joined:</strong>{" "}
              {viewUser.joinedOn}
            </p>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showAdd && (
        <UserModal
          title={
            selectedUser
              ? "Edit User"
              : "Add User"
          }
          onClose={() => {
            setShowAdd(false);
            setSelectedUser(null);
          }}
        >
          <UserForm
  initialData={selectedUser || undefined}
  onSubmit={async (user) => {
  console.log("USER RECEIVED IN USERMANAGEMENT:", user);

  try {
    if (selectedUser) {
      console.log("Updating user...");

      const updatedUser = await updateUser(
        selectedUser.id,
        {
          ...user,
          id: selectedUser.id,
        }
      );

      console.log("UPDATED USER:", updatedUser);

      await loadUsers();
    } else {
      console.log("Creating user...");

      const createdUser = await createUser(user);

      console.log(
        "CREATED USER FROM MOCKAPI:",
        createdUser
      );

      await loadUsers();
    }

    setShowAdd(false);
    setSelectedUser(null);
  } catch (error) {
    console.error("API ERROR:", error);
  }
}}
/>
        </UserModal>
      )}

      {/* Delete Modal */}
      {showDelete && (
        <ConfirmModal
          onConfirm={handleDelete}
          onCancel={() => {
            setShowDelete(false);
            setSelectedUser(null);
          }}
        />
      )}

    </div>
  );
};

export default UserManagement;