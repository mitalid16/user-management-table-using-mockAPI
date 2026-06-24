import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import type { User } from "../components/types/user.types";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onView: (user: User) => void;
}

const UserTable = ({
  users,
  onEdit,
  onDelete,
  onView,
}: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-4 text-left font-semibold">
                Name
              </th>

              <th className="p-4 text-left font-semibold">
                Email
              </th>

              <th className="p-4 text-left font-semibold">
                Role
              </th>

              <th className="p-4 text-left font-semibold">
                Status
              </th>

              <th className="p-4 text-left font-semibold">
                Joined On
              </th>

              <th className="p-4 text-center font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-12 text-gray-500"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50 transition duration-200"
                >
                  <td className="p-4 font-medium">
                    {user.fullName}
                  </td>

                  <td className="p-4 text-gray-600">
                    {user.email}
                  </td>

                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      {user.role}
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="p-4 text-gray-600">
                    {user.joinedOn}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => onView(user)}
                        className="text-green-600 hover:text-green-800 hover:scale-110 transition"
                        title="View User"
                      >
                        <FaEye size={16} />
                      </button>

                      <button
                        onClick={() => onEdit(user)}
                        className="text-blue-600 hover:text-blue-800 hover:scale-110 transition"
                        title="Edit User"
                      >
                        <FaEdit size={16} />
                      </button>

                      <button
                        onClick={() => onDelete(user)}
                        className="text-red-600 hover:text-red-800 hover:scale-110 transition"
                        title="Delete User"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;