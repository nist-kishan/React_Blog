import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../useContext/AuthContext'

export default function ProtectedRoute({ children, allowedRoles }) {
    const location = useLocation();
    const { isAuthenticated, hasRole } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    if (allowedRoles && !hasRole(allowedRoles)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
}
