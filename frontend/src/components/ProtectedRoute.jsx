import {
    Link,
    Navigate,
    useLocation
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, requiredRole }) {

    const { user, loading } = useAuth();

    const location = useLocation();

    if (loading) {
        return <p>Checking login session...</p>;
    }

    if (!user) {

        if (location.pathname === "/my-orders") {
            return (
                <section className="my-orders-page">

                    <h1>My Orders</h1>

                    <div className="no-orders">

                        <h2>You are not signed in</h2>

                        <p>
                            Please sign in to view your order history.
                        </p>

                        <Link
                            to="/signin"
                            state={{ returnTo: "/my-orders" }}
                        >
                            Sign In
                        </Link>

                    </div>

                </section>
            );
        }

        return (
            <Navigate
                to="/signin"
                state={{ returnTo: location.pathname }}
                replace
            />
        );
    }

    if (requiredRole && user.role !== requiredRole) {

        return (

            <div style={{
                textAlign: "center",
                padding: "80px 20px"
            }}>

                <h1>403 — Access Denied</h1>

                <p>You do not have permission to access this page.</p>

                <Link to="/">Return Home</Link>

            </div>

        );
    }

    return children;
}

export default ProtectedRoute;