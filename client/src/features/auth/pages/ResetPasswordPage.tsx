import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { AuthCard, PasswordInput, PasswordStrengthMeter } from '@/components/auth';
import { AuthLayout } from '@/components/layout';
import { resetPasswordSchema, type ResetPasswordFormData } from '@/validation/auth.schema';
import { authApi } from '@/api';
import { ROUTES } from '@/constants';

export function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const password = watch('password');

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) { setError('Invalid reset link.'); return; }
    setError(''); setIsLoading(true);
    try {
      await authApi.resetPassword(token, data);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Reset failed. Link may have expired.');
    } finally { setIsLoading(false); }
  };

  if (!token) {
    return (
      <AuthLayout>
        <AuthCard title="Invalid link" subtitle="This reset link is invalid">
          <div className="text-center space-y-4 py-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center">
              <AlertCircle className="size-8 text-destructive" />
            </div>
            <Link to={ROUTES.FORGOT_PASSWORD}><Button variant="outline" className="w-full">Request new link</Button></Link>
          </div>
        </AuthCard>
      </AuthLayout>
    );
  }

  if (isSuccess) {
    return (
      <AuthLayout>
        <AuthCard title="Password reset!" subtitle="Your password has been changed">
          <div className="text-center space-y-4 py-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center animate-pulse-glow">
              <CheckCircle2 className="size-8 text-emerald-400" />
            </div>
            <p className="text-sm text-muted-foreground">You can now sign in with your new password.</p>
            <Link to={ROUTES.LOGIN}><Button className="w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 text-white">Sign in</Button></Link>
          </div>
        </AuthCard>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <AuthCard title="Reset your password" subtitle="Enter your new password below">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive animate-fade-in">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="reset-password">New Password</Label>
            <div className="relative input-glow rounded-lg">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground z-10" />
              <PasswordInput id="reset-password" placeholder="Create a new password" className="pl-10" {...register('password')} />
            </div>
            {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            <PasswordStrengthMeter password={password} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reset-confirm">Confirm New Password</Label>
            <div className="relative input-glow rounded-lg">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground z-10" />
              <PasswordInput id="reset-confirm" placeholder="Confirm your new password" className="pl-10" {...register('confirmPassword')} />
            </div>
            {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>}
          </div>
          <Button type="submit" className="w-full h-10 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all" disabled={isLoading} id="reset-password-submit-btn">
            {isLoading ? <><Loader2 className="size-4 animate-spin" />Resetting...</> : 'Reset password'}
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
