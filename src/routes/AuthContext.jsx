import React, { createContext, useState, useEffect } from "react";
import { saveToken, saveUser, getUser, getToken } from "./Utils";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getToken()); // inicializa desde el token en localStorage
  const [user, setUser] = useState(getUser());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // No es necesario volver a setear el token y el usuario en useEffect
    setIsLoading(false);
  }, []);

  const handleSaveToken = (token) => {
    setToken(token);
    saveToken(token);
  };

  const handleSaveUser = (user) => {
    setUser(user);
    saveUser(user);
  };

  const removeToken = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ handleSaveToken, removeToken, handleSaveUser, token, isLoading, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };
