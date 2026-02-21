import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const USERS_DB = {
  admin: {
    email: "admin@rxcompute.com",
    password: "admin123",
    name: "Arjun Verma",
    role: "admin",
    avatar: "AV",
  },
  pharmacy: {
    email: "pharmacy@rxcompute.com",
    password: "pharma123",
    name: "Dr. Priya Patel",
    role: "pharmacy",
    pharmacyNode: "PH-001",
    avatar: "PP",
  },
  warehouse: {
    email: "warehouse@rxcompute.com",
    password: "warehouse123",
    name: "Rahul Menon",
    role: "warehouse",
    warehouseNode: "WH-001",
    avatar: "RM",
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const found = Object.values(USERS_DB).find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      setUser(found);
      return { success: true, user: found };
    }
    return { success: false, error: "Invalid email or password" };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { USERS_DB };