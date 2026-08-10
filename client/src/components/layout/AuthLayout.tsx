import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="auth-background flex items-center justify-center p-4 min-h-screen relative">
      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-72 h-72 rounded-full opacity-30 blur-3xl"
          style={{
            background: 'linear-gradient(135deg, oklch(0.5 0.22 270), oklch(0.4 0.18 300))',
            top: '10%',
            left: '5%',
            animation: 'orb-float-1 20s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: 'linear-gradient(135deg, oklch(0.55 0.2 300), oklch(0.5 0.15 200))',
            bottom: '5%',
            right: '10%',
            animation: 'orb-float-2 25s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-48 h-48 rounded-full opacity-25 blur-2xl"
          style={{
            background: 'linear-gradient(135deg, oklch(0.6 0.18 200), oklch(0.5 0.2 240))',
            top: '50%',
            right: '30%',
            animation: 'orb-float-1 15s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
