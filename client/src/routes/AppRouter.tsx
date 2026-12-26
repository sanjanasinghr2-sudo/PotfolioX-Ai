import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { PublicRoute } from './PublicRoute';
import { ROUTES } from '@/constants';
import { Loader2 } from 'lucide-react';

// Code Splitting / Lazy Loading for Performance
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import('@/features/auth/pages/VerifyEmailPage').then(m => ({ default: m.VerifyEmailPage })));
const OAuthCallbackPage = lazy(() => import('@/features/auth/pages/OAuthCallbackPage').then(m => ({ default: m.OAuthCallbackPage })));

const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage').then(m => ({ default: m.DashboardPage })));
const ResumePage = lazy(() => import('@/features/resume/pages/ResumePage').then(m => ({ default: m.ResumePage })));
const PortfolioBuilderPage = lazy(() => import('@/features/portfolio/pages/PortfolioBuilderPage').then(m => ({ default: m.PortfolioBuilderPage })));
const Premium3DPortfolio = lazy(() => import('@/features/portfolio/pages/Premium3DPortfolio').then(m => ({ default: m.Premium3DPortfolio })));
const AdminDashboardPage = lazy(() => import('@/features/admin/pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const PricingPage = lazy(() => import('@/features/subscription/pages/PricingPage').then(m => ({ default: m.PricingPage })));
const LandingPage = lazy(() => import('@/features/landing/pages/LandingPage').then(m => ({ default: m.LandingPage })));

// Global Loading Fallback
const PageLoader = () => (
  <div className="h-screen w-screen flex flex-col items-center justify-center bg-background text-foreground space-y-4">
    <Loader2 className="size-8 text-indigo-500 animate-spin" />
    <p className="text-sm text-muted-foreground animate-pulse">Loading Module...</p>
  </div>
);

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Landing Page */}
          <Route path={ROUTES.HOME} element={<LandingPage />} />

          {/* Public Auth Routes */}
          <Route path={ROUTES.LOGIN} element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path={ROUTES.REGISTER} element={<PublicRoute><RegisterPage /></PublicRoute>} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
          <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
          <Route path={ROUTES.VERIFY_EMAIL} element={<VerifyEmailPage />} />
          <Route path={ROUTES.AUTH_CALLBACK} element={<OAuthCallbackPage />} />

          {/* Builder Routes */}
          <Route element={<PortfolioBuilderPage />} path={ROUTES.BUILDER} />
          <Route element={<Premium3DPortfolio />} path="/3d-portfolio" />
          
          <Route element={<DashboardLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
            <Route path={ROUTES.RESUME} element={<ResumePage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path={ROUTES.PROFILE} element={<DashboardPage />} />
            <Route path={ROUTES.SETTINGS} element={<DashboardPage />} />
          </Route>

          {/* Redirects */}
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
