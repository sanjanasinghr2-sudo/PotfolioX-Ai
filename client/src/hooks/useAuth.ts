import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/api';
import { ROUTES } from '@/constants';

export function useAuth() {
  const {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    loginSuccess,
    logout: storeLogout,
    setLoading,
    setUser,
    setAccessToken,
  } = useAuthStore();

  const navigate = useNavigate();

  // Attempt to restore session on mount
  useEffect(() => {
    const initAuth = async () => {
      if (accessToken && !user) {
        try {
          const response = await authApi.getMe();
          if (response.data?.user) {
            setUser(response.data.user);
          }
        } catch {
          // Token invalid — try refresh
          try {
            const refreshResponse = await authApi.refreshToken();
            if (refreshResponse.data) {
              setAccessToken(refreshResponse.data.accessToken);
              setUser(refreshResponse.data.user);
            }
          } catch {
            storeLogout();
          }
        }
      }
      setLoading(false);
    };

    initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Logout even if API fails
    } finally {
      storeLogout();
      navigate(ROUTES.LOGIN);
    }
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    loginSuccess,
    logout,
  };
}
