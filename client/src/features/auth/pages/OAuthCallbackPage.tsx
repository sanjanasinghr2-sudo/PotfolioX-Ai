import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/api';
import { ROUTES } from '@/constants';

export function OAuthCallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginSuccess } = useAuthStore();

  useEffect(() => {
    const handleCallback = async () => {
      const token = searchParams.get('token');
      const error = searchParams.get('error');

      if (error) {
        navigate(`${ROUTES.LOGIN}?error=${error}`);
        return;
      }

      if (token) {
        try {
          useAuthStore.getState().setAccessToken(token);
          const response = await authApi.getMe();
          if (response.data?.user) {
            loginSuccess(response.data.user, token);
            navigate(ROUTES.DASHBOARD);
          } else {
            navigate(`${ROUTES.LOGIN}?error=auth_failed`);
          }
        } catch {
          navigate(`${ROUTES.LOGIN}?error=auth_failed`);
        }
      } else {
        navigate(ROUTES.LOGIN);
      }
    };

    handleCallback();
  }, [searchParams, navigate, loginSuccess]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <Loader2 className="size-10 text-primary animate-spin mx-auto" />
        <p className="text-muted-foreground">Completing sign in...</p>
      </div>
    </div>
  );
}
