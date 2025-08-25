import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

interface AuthContextType {
  role: string[];
  setRole: (role: AuthContextType["role"]) => void;
  isLogin: boolean;
  setLogin: (isLogin: boolean) => void;
  loginDetails: any;
  setLoginDetail: (loginDetails: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<AuthContextType["role"]>(
    JSON.parse(localStorage.getItem("role") as string) || ["user"]
  );
  const [isLogin, setLogin] = useState<boolean>(
    !!localStorage.getItem("isLogin") || false
  );
  const [loginDetails, setLoginDetail] = useState<any>(
    JSON.parse(localStorage.getItem("loginDetails") as string) || {}
  );

  useEffect(() => {
    localStorage.setItem("role", JSON.stringify(role));
  }, [role]);

  useEffect(() => {
    if (isLogin) {
   
      localStorage.setItem("isLogin", "true");
    } else {
      localStorage.removeItem("isLogin");
    }
  }, [isLogin]);

  useEffect(() => {
    localStorage.setItem("loginDetails", JSON.stringify(loginDetails));
  }, [loginDetails]);

  return (
    <AuthContext.Provider
      value={{ role, setRole, setLogin, isLogin, loginDetails, setLoginDetail }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};
