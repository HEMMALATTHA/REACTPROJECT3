import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // role: "student" | "teacher"
  const [role, setRole] = useState("student");
  const [user, setUser] = useState(null); // {username}

  const login = (username, password) => {
    // demo: accept any non-empty credentials
    if (username && password) {
      setUser({ username });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ role, setRole, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
