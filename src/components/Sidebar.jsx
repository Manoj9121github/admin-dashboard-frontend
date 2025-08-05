import { useState } from "react";

const Sidebar = () => {
  const [active, setActive] = useState("Dashboard");

  const links = ["Dashboard", "Users", "Reports", "Settings"];

  return (
    <aside className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-8">⚙️ Admin</h2>
      <nav className="flex flex-col gap-4">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActive(link)}
            className={`text-left px-2 py-1 rounded hover:bg-gray-700 ${
              active === link ? "bg-gray-700 font-semibold" : ""
            }`}
          >
            {link}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
