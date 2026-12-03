import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Redirects to /login without a token. With role="LIBRARIAN" it also blocks patrons
// (the API enforces roles too; this only keeps the UI tidy).
export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  const location = useLocation();
  const hasToken = Boolean(localStorage.getItem('token'));

  if (!hasToken || !user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}
