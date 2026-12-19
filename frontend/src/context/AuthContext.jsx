import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

const AuthContext = createContext();

const API = "http://localhost:8080/api/auth";

async function getCsrfToken() {

    const response = await fetch(`${API}/csrf`, {
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Could not connect to authentication server");
    }

    const data = await response.json();

    return data.token;
}

async function authPost(endpoint, body, contentType) {

    const csrfToken = await getCsrfToken();

    const headers = {
        "X-CSRF-TOKEN": csrfToken
    };

    if (contentType) {
        headers["Content-Type"] = contentType;
    }

    return fetch(`${API}/${endpoint}`, {
        method: "POST",
        credentials: "include",
        headers,
        body
    });
}

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [sessionError, setSessionError] = useState("");

    // Check whether a user is already logged in

    useEffect(() => {

        const controller = new AbortController();

        async function checkSession() {

            try {

                const response = await fetch(`${API}/me`, {
                    credentials: "include",
                    signal: controller.signal
                });

                if (response.ok) {

                    const data = await response.json();
                    setUser(data);

                } else if (response.status === 401) {

                    setUser(null);

                } else {

                    throw new Error("Could not check login session");
                }

            } catch (error) {

                if (error.name !== "AbortError") {
                    setSessionError(error.message);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        checkSession();

        return () => controller.abort();

    }, []);

    // User registration

    async function register(fullName, email, password) {

        const response = await authPost(
            "register",
            JSON.stringify({
                fullName,
                email,
                password
            }),
            "application/json"
        );

        if (response.status === 409) {
            throw new Error("Email is already registered");
        }

        if (!response.ok) {
            throw new Error("Registration failed. Check your details.");
        }

        return response.json();
    }

    // User login

    async function login(email, password) {

        const formData = new URLSearchParams();

        formData.append("email", email);
        formData.append("password", password);

        const response = await authPost(
            "login",
            formData,
            "application/x-www-form-urlencoded"
        );

        if (response.status === 401) {
            throw new Error("Invalid email or password");
        }

        if (!response.ok) {
            throw new Error("Login failed");
        }

        const userResponse = await fetch(`${API}/me`, {
            credentials: "include"
        });

        if (!userResponse.ok) {
            throw new Error("Could not retrieve user information");
        }

        const userData = await userResponse.json();

        setUser(userData);
        setSessionError("");

        return userData;
    }

    // User logout

    async function logout() {

        const response = await authPost("logout");

        if (!response.ok) {
            throw new Error("Logout failed");
        }

        setUser(null);
        setSessionError("");
    }

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            sessionError,
            register,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}