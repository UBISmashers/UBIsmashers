import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  allowOrganiser?: boolean;
}

export function ProtectedRoute({ children, requireAdmin = false, allowOrganiser = false }: ProtectedRouteProps) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin-login" replace />;
  }

  const hasAccess = user?.role === 'admin' || (allowOrganiser && user?.role === 'organiser');
  if (requireAdmin && !hasAccess) {
    return <Navigate to={user?.role === 'organiser' ? '/tournaments' : '/dashboard'} replace />;
  }

  if (!requireAdmin && user?.role === 'organiser') {
    return <Navigate to="/tournaments" replace />;
  }

  return <>{children}</>;
}

