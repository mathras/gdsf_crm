import { Navigate, Outlet } from 'react-router-dom';
import { GlobalRole, useAuthStore } from '@/stores/auth.store';

interface Props {
  roles?: GlobalRole[];
}

export function ProtectedRoute({ roles }: Props) {
  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);

  if (!user || !accessToken) {
    return <Navigate to="/login" replace />;
  }
  if (roles?.length && !roles.includes(user.roleGlobal)) {
    return <Navigate to="/leads/clientes" replace />;
  }
  return <Outlet />;
}
