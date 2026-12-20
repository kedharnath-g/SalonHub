import logo from "../assets/images/mainLogo.png";
import "./Navbar.css";

import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { user, logout, loading } = useAuth();

    const navigate = useNavigate();

    const location = useLocation();

    const [logoutError, setLogoutError] = useState("");

    useEffect(() => {

        if (location.pathname === "/") {

            if (location.hash) {

                const section = document.getElementById(
                    location.hash.substring(1)
                );

                section?.scrollIntoView({ behavior: "smooth" });

            } else {

                window.scrollTo(0, 0);
            }
        }

    }, [location.pathname, location.hash]);

    async function handleLogout() {

        setLogoutError("");

        try {

            await logout();

            navigate("/");

        } catch (error) {

            setLogoutError(error.message);
        }
    }

    return (

        <nav className="navbar">

            <img
                className="logo"
                src={logo}
                alt="OnlySaloon"
            />

            <div className="nav-links">

                <Link
                    to="/"
                    className={
                        location.pathname === "/" && !location.hash
                            ? "active" : ""
                    }
                >
                    Home
                </Link>

                <Link
                    to="/#about"
                    className={
                        location.hash === "#about"
                            ? "active" : ""
                    }
                >
                    About Us
                </Link>

                <Link
                    to="/#contact"
                    className={
                        location.hash === "#contact"
                            ? "active" : ""
                    }
                >
                    Contact Us
                </Link>

                <Link
                    to="/my-orders"
                    className={
                        location.pathname === "/my-orders"
                            ? "active" : ""
                    }
                >
                    My Orders
                </Link>

                {user ? (

                    <>

                        {user.role === "ADMIN" && (

                            <Link
                                to="/admin"
                                className={
                                    location.pathname === "/admin"
                                        ? "active" : ""
                                }
                            >
                                Dashboard
                            </Link>

                        )}

                        <span className="user-name">
                            Hi, {user.fullName.split(" ")[0]}
                        </span>

                        <button
                            className="signin"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>

                    </>

                ) : (

                    <button
                        className="signin"
                        disabled={loading}
                        onClick={() => navigate("/signin")}
                    >
                        Sign In
                    </button>

                )}

                {logoutError && (
                    <span className="logout-error" role="alert">
                        {logoutError}
                    </span>
                )}

            </div>

        </nav>
    );
}

export default Navbar;