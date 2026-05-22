import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { LoginView } from '../../features/auth/components/LoginView';
import { DashboardView } from '@/features/projects';
import { WorkspaceSelectorView } from '../../features/workspace/components/WorkspaceSelectorView';
import type { AuthPhase } from '../../features/auth/types/auth';

function phaseRedirect(phase: AuthPhase): string {
  if (phase === 'pre_authenticated') return '/workspace';
  if (phase === 'authenticated') return '/dashboard';
  return '/login';
}

function GuestRoute() {
  const { phase } = useAuth();

  if (phase === 'pre_authenticated') {
    return <Navigate to="/workspace" replace />;
  }

  if (phase === 'authenticated') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

function PreAuthRoute() {
  const { phase } = useAuth();

  if (phase === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  if (phase === 'authenticated') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

function ProtectedRoute() {
  const { phase } = useAuth();

  if (phase === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  if (phase === 'pre_authenticated') {
    return <Navigate to="/workspace" replace />;
  }

  return <Outlet />;
}

function RootRedirect() {
  const { phase } = useAuth();
  return <Navigate to={phaseRedirect(phase)} replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginView />} />
      </Route>

      <Route element={<PreAuthRoute />}>
        <Route path="/workspace" element={<WorkspaceSelectorView />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardView />} />
      </Route>

      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}
