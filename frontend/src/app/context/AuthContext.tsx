import { createContext, ReactNode, useContext } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { User } from '@/features/auth/types';

interface AuthContextValue {
  user: User | undefined;
  token: string | null;
  isAuthenticated: boolean;
  isUserLoading: boolean;
  errorMessage: string | null;
  login: (credentials: { email: string; password: string }) => Promise<User>;
  logout: () => void;
  refetchUser: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }

  return context;
}
