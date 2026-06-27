import { createContext, useContext, useState } from "react";
import API from "../api/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("arviAdmin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  const login = async (email, password) => {
    const response = await API.post("/auth/login", { email, password });

    localStorage.setItem("arviAdminToken", response.data.token);
    localStorage.setItem("arviAdmin", JSON.stringify(response.data));

    setAdmin(response.data);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("arviAdminToken");
    localStorage.removeItem("arviAdmin");
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
