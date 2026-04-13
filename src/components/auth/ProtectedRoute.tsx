import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Droplet } from 'lucide-react';

export const ProtectedRoute = () => {
  const { currentUser, loading } = useAuth();

  if (loading) return <div className="h-screen flex items-center justify-center text-primary"><Droplet className="animate-pulse" size={48} /></div>;
  if (!currentUser) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export const AdminRoute = () => {
  const { currentUser, userData, loading } = useAuth();

  if (loading) return <div className="h-screen flex items-center justify-center text-primary"><Droplet className="animate-pulse" size={48} /></div>;
  if (!currentUser) return <Navigate to="/login" replace />;
  if (userData?.role !== 'admin') return <Navigate to="/dashboard" replace />; // Kick non-admins out

  return <Outlet />;
};
