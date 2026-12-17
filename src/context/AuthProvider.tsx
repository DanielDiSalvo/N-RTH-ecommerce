import { useEffect, useState, type ReactNode } from "react";
import type { User } from "firebase/auth";

import { AuthContext } from "./authContext";
import {
  registerUser,
  loginUser,
  logoutUser,
  subscribeToAuthChanges,
} from "../services/authService";

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const register = async (
    name: string,
    email: string,
    password: string,
  ): Promise<void> => {
    const newUser = await registerUser(name, email, password);
    setUser(newUser);
  };

  const login = async (email: string, password: string): Promise<void> => {
    await loginUser(email, password);
  };

  const logout = async (): Promise<void> => {
    await logoutUser();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
