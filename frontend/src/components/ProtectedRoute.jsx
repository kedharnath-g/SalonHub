import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {

    const { user, loading } = useAuth();

    const location = useLocation();

    if (loading) {
        return <p>Checking login session...</p>;
    }

    if (!user) {
        return (
            <Navigate
                to="/signin"
                state={{ returnTo: location.pathname }}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;