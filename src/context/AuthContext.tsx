import { createContext, useContext, useEffect, useState } from "react";
import {
  AuthContextType,
  LoginCredentials,
} from "../../src/types/authTypes";
import { storage } from "../../lib/mmk";
import { loginService } from "../service/authentication";
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const getUser = async () => {
    setIsLoading(true);
    try {
      const userName = storage.getString("user.name")
      if (!userName) throw new Error("login");
      setIsAuthenticated(true);
      setName(userName);
      setIsLoading(false);
    } catch {
      setIsLoading(false);
    }
    setIsLoading(false);
  };
  useEffect(() => {
    getUser();
  }, []);


  const login = async ({ name }: LoginCredentials) => {
    setIsLoading(true);
    try{
      const res=await loginService({name})
      if (!res) throw new Error("please provide a valid name");
      setIsAuthenticated(true);
      setName(name)
    }catch (e){
      setIsLoading(false); 
      if(e instanceof Error)throw new Error(e.message)
    }
    setIsLoading(false);
    return null;
  };

  async function logout() {
    await storage.remove("user.name");
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{ login,name, isLoading, isAuthenticated, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("you are out of auth context ");
  }
  return context;
}
