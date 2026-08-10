import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthCard } from '@/components/auth';
import { AuthLayout } from '@/components/layout';
import { authApi } from '@/api';
import { ROUTES } from '@/constants';

export function VerifyEmailPage() {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verify = async () => {
      if (!token) { setStatus('error'); setMessage('Invalid verification link.'); return; }
      try {
        const res = await authApi.verifyEmail(token);
        setStatus('success');
        setMessage(res.message || 'Email verified successfully!');
      } catch (err: any) {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Verification failed. The link may have expired.');
      }
    };
    verify();
  }, [token]);

  return (
    <AuthLayout>
      <AuthCard
        title={status === 'loading' ? 'Verifying...' : status === 'success' ? 'Email Verified!' : 'Verification Failed'}
        subtitle={status === 'loading' ? 'Please wait while we verify your email' : undefined}
      >
        <div className="text-center space-y-4 py-4">
          {status === 'loading' && (
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Loader2 className="size-8 text-primary animate-spin" />
            </div>
          )}
          {status === 'success' && (
            <>
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse-glow">
                <CheckCircle2 className="size-8 text-emerald-400" />
              </div>
              <p className="text-sm text-muted-foreground">{message}</p>
              <Link to={ROUTES.LOGIN}>
                <Button className="w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 text-white">
                  Sign in to your account
                </Button>
              </Link>
            </>
          )}
          {status === 'error' && (
            <>
              <div className="mx-auto w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center">
                <AlertCircle className="size-8 text-destructive" />
              </div>
              <p className="text-sm text-muted-foreground">{message}</p>
              <Link to={ROUTES.LOGIN}>
                <Button variant="outline" className="w-full">Back to Sign in</Button>
              </Link>
            </>
          )}
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
