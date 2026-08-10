import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '@/constants';

interface AuthCardProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  footer?: ReactNode;
}

export function AuthCard({ children, title, subtitle, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-md mx-auto animate-slide-up">
      {/* Logo */}
      <div className="text-center mb-8">
        <Link to="/" className="inline-block group">
          <div className="flex items-center justify-center gap-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 opacity-20 blur-sm group-hover:opacity-40 transition-opacity" />
            </div>
            <span className="text-xl font-bold text-gradient">{APP_NAME}</span>
          </div>
        </Link>
      </div>

      {/* Card */}
      <div className="glass-card rounded-2xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-foreground tracking-tight" id="auth-title">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>

        {/* Content */}
        <div className="stagger-children">{children}</div>
      </div>

      {/* Footer */}
      {footer && (
        <div className="mt-6 text-center text-sm text-muted-foreground">
          {footer}
        </div>
      )}
    </div>
  );
}
