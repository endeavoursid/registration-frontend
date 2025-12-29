import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const loc = useLocation();

  if (loading) return <div className="p-6">Checking session…</div>;
  if (!user) return <Navigate to="/expo-1" replace state={{ from: loc }} />;

  return children;
}
