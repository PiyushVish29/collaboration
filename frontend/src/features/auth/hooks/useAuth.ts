import { useCallback, useEffect, useMemo, useState } from 'react';
import { useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';
import { getCurrentUser, login as loginRequest } from '@/features/auth/api/authApi';
import { LoginCredentials, LoginResponse, User } from '@/features/auth/types';

const ACCESS_TOKEN_KEY = 'collab_access_token';

export interface AuthState {
  user: User | undefined;
  token: string | null;
  isAuthenticated: boolean;
  isUserLoading: boolean;
  errorMessage: string | null;
  login: (credentials: LoginCredentials) => Promise<User>;
  logout: () => void;
  refetchUser: () => void;
}

export function useAuth(): AuthState {
  const queryClient = useQueryClient();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const token = useMemo(() => localStorage.getItem(ACCESS_TOKEN_KEY), []);
  const isAuthenticated = Boolean(token);

  const currentUserQuery = useQuery({
    queryKey: ['currentUser'],
    queryFn: getCurrentUser,
    enabled: isAuthenticated,
    retry: false,
  }) as UseQueryResult<User, Error>;

  useEffect(() => {
    if (currentUserQuery.isError) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    }
  }, [currentUserQuery.isError]);

  const user = currentUserQuery.data;
  const isUserLoading = currentUserQuery.isLoading;
  const refetchUser = currentUserQuery.refetch;

  const login = useCallback(async (credentials: LoginCredentials) => {
    setErrorMessage(null);
    try {
      const response: LoginResponse = await loginRequest(credentials);
      localStorage.setItem(ACCESS_TOKEN_KEY, response.accessToken);
      queryClient.setQueryData(['currentUser'], response.user);
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      return response.user;
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Unable to sign in.');
      }
      throw error;
    }
  }, [queryClient]);

  const logout = useCallback(() => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    queryClient.clear();
    window.location.href = '/login';
  }, [queryClient]);

  return {
    user,
    token,
    isAuthenticated,
    isUserLoading,
    errorMessage,
    login,
    logout,
    refetchUser,
  };
}
