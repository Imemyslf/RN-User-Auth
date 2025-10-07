import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useState } from "react";
import { AuthContextProviderProps, authContextType } from "../types/types";

export const AuthContext = createContext<authContextType>({
  token: "",
  isAuthenticated: false,
  authenticate: (token: string) => {},
  logout: () => {},
});

export const AuthContextProvider = ({ children }: AuthContextProviderProps) => {
  const [token, setToken] = useState<string | null>(null);

  const authenticate = (token: string) => {
    setToken(token);
    AsyncStorage.setItem("token", token);
  };

  const logout = () => {
    setToken(null);
    AsyncStorage.removeItem("token");
  };

  const value = {
    token: token,
    isAuthenticated: !!token,
    authenticate: authenticate,
    logout: logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
