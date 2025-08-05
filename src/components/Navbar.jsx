import { useTheme } from "../context/TemeContext";
import { useRole } from "../context/RoleContext";

const Navbar = () => {
  const { darkMode, setDarkMode } = useTheme();
  const { role, setRole } = useRole();

  return (
    <header className="w-full bg-white dark:bg-gray-800 px-4 py-3 shadow flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-700 dark:text-white">
        Admin Dashboard
      </h1>
      <div className="flex items-center gap-4">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="text-sm px-2 py-1 rounded bg-gray-200 dark:bg-gray-700 dark:text-white"
        >
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="viewer">Viewer</option>
        </select>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white">
          M
        </div>
      </div>
    </header>
  );
};

export default Navbar;
