import { useRole } from "../../context/RoleContext";

const UserTable = ({ users }) => {
  const { role } = useRole();

  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-4 w-full">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
        👥 Users
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700 text-left">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Role</th>
              {role === "admin" && <th className="p-2 text-center">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-200 dark:border-gray-700"
              >
                <td className="p-2">{user.name}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2 capitalize">{user.role}</td>
                {role === "admin" && (
                  <td className="p-2 text-center">
                    <button className="text-sm text-blue-600 hover:underline mr-2">
                      Edit
                    </button>
                    <button className="text-sm text-red-500 hover:underline">
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;
