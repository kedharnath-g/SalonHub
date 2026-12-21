import { useState } from "react";

import {
    Link,
    useNavigate,
    useLocation,
    Navigate
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./AuthPage.css";

function AuthPage({ mode }) {

    const { user, loading, login, register } = useAuth();

    const navigate = useNavigate();

    const location = useLocation();

    const returnTo =
    [
        "/checkout",
        "/my-orders",
        "/admin",
        "/admin/orders"
    ].includes(location.state?.returnTo)

        ? location.state.returnTo

        : "/";

    const [error, setError] = useState("");

    const [submitting, setSubmitting] = useState(false);

    const isSignUp = mode === "signup";

    async function handleSubmit(e) {

        e.preventDefault();

        if (submitting) {
            return;
        }

        setSubmitting(true);
        setError("");

        const formData = new FormData(e.currentTarget);

        const email = formData.get("email");

        const password = formData.get("password");

        try {

            if (isSignUp) {

                const fullName = formData.get("fullName");

                await register(fullName, email, password);

                navigate("/signin", {
                    replace: true,
                    state: {
                        message: "Account created successfully. Please sign in.",
                        returnTo: returnTo
                    }
                });

            } else {

                await login(email, password);

                navigate(returnTo, { replace: true });
            }

        } catch (error) {

            setError(error.message);

        } finally {

            setSubmitting(false);
        }
    }

    if (loading) {
        return <p>Checking login session...</p>;
    }

    if (user) {
        return <Navigate to={returnTo} replace />;
    }

    return (

        <section className="auth-page">

            <div className="auth-panel">

                <h1>
                    {isSignUp
                        ? "Create your account"
                        : "Welcome back"}
                </h1>

                <p className="auth-subtitle">
                    {isSignUp
                        ? "Join OnlySaloon today"
                        : "Sign in to your OnlySaloon account"}
                </p>

                <form onSubmit={handleSubmit}>

                    {isSignUp && (

                        <div className="auth-field">

                            <label htmlFor="fullName">
                                Full Name
                            </label>

                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                maxLength={255}
                                required
                            />

                        </div>
                    )}

                    <div className="auth-field">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            maxLength={254}
                            required
                        />

                    </div>

                    <div className="auth-field">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            autoComplete={
                                isSignUp
                                    ? "new-password"
                                    : "current-password"
                            }
                            minLength={isSignUp ? 12 : undefined}
                            required
                        />

                        {isSignUp && (
                            <small>
                                Use at least 12 characters.
                            </small>
                        )}

                    </div>

                    {error && (
                        <p className="auth-error" role="alert">
                            {error}
                        </p>
                    )}

                    {!isSignUp && location.state?.message && (
                        <p className="auth-success">
                            {location.state.message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={submitting}
                    >

                        {submitting
                            ? "Please wait..."
                            : isSignUp
                                ? "Sign Up"
                                : "Sign In"}

                    </button>

                </form>

                <p className="auth-switch">

                    {isSignUp
                        ? "Already have an account? "
                        : "Don't have an account? "}

                    <Link
                        to={isSignUp ? "/signin" : "/signup"}
                        state={{ returnTo: returnTo }}
                    >
                        {isSignUp ? "Sign In" : "Sign Up"}
                    </Link>

                </p>

            </div>

        </section>
    );
}

export default AuthPage;