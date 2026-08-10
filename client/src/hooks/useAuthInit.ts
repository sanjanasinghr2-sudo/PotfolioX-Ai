import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/api';

/**
 * Initialize authentication on app load.
 * This hook restores the user session if a valid access token exists.
 * Does not use useNavigate, so can be called from App root component.
 */
export function useAuthInit() {
  const {
    user,
    accessToken,
    setLoading,
    setUser,
    setAccessToken,
    logout: storeLogout,
  } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      try {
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
      } finally {
        setLoading(false);
      }
    };

    initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
