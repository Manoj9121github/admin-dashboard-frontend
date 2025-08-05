import { createContext, useContext, useState } from "react";

// Fake logged-in role
const RoleContext = createContext();

export const RoleProvider = ({ children }) => {
  const [role, setRole] = useState("admin"); // change to 'manager' or 'viewer' to simulate

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);
