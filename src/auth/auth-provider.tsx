/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; requires2FA?: boolean }>;
  verifyTwoFactor: (email: string, code: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  requires2FA: boolean;
  pendingEmail?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [requires2FA, setRequires2FA] = useState(true);
  const [pendingEmail, setPendingEmail] = useState<string | undefined>();

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('auth-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // 🔹 Simulated login (replace with API)
      // Mock: 2FA required for specific email
      if (email === 'demo@kt.com') {
        setRequires2FA(true);
        setPendingEmail(email);
        setIsLoading(false);
        console.log('2fa required');
      }

      // Otherwise, normal login
      const user = { id: '1', email, name: 'John Doe' };
      setUser(user);
      localStorage.setItem('auth-user', JSON.stringify(user));
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };

  const verifyTwoFactor = async (email: string, code: string) => {
    setIsLoading(true);
    try {
      // 🔹 Simulate backend verification
      if (code === '123456') {
        const user = { id: '1', email, name: 'John 2FA User' };
        setUser(user);
        localStorage.setItem('auth-user', JSON.stringify(user));
        setRequires2FA(false);
        setPendingEmail(undefined);
        setIsLoading(false);
        return true;
      } else {
        throw new Error('Invalid code');
      }
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setRequires2FA(false);
    setPendingEmail(undefined);
    localStorage.removeItem('auth-user');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        verifyTwoFactor,
        logout,
        isLoading,
        isAuthenticated,
        requires2FA,
        pendingEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
