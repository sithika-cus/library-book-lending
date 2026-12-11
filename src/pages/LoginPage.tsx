
import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Navigate } from "react-router-dom";

import { useAuthStore } from "../store/authStore";
import ErrorMessage from "../components/ErrorMessage";

function LoginPage() {

    const navigate = useNavigate();

    const { token, login, loading, error } =
        useAuthStore();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const emailError =
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            ? "Enter a valid email address."
            : "";

    const passwordError =
        password.length < 8
            ? "Password must contain at least 8 characters."
            : "";

    const isValid = !emailError && !passwordError;

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!isValid || loading) {
            return;
        }

        const success = await login({
            email: email.trim(),
            password
        });

        if (success) {
            navigate("/books", { replace: true });
        }
    }

    if (token) {
        return <Navigate to="/books" replace />;
    }

    return (
        <section className="login-page">

            <h1>Login to LibraryHub</h1>

            <p>Sign in to manage and borrow books.</p>

            {error && <ErrorMessage message={error} />}

            <form
                className="login-form"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="form-group">
                    <label htmlFor="email">
                        Email Address
                    </label>

                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        aria-invalid={!!emailError}
                        aria-describedby="email-error"
                        required
                    />

                    <small
                        id="email-error"
                        className="field-error"
                    >
                        {emailError}
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        aria-invalid={!!passwordError}
                        aria-describedby="password-error"
                        required
                    />

                    <small
                        id="password-error"
                        className="field-error"
                    >
                        {passwordError}
                    </small>
                </div>

                <button
                    type="submit"
                    disabled={!isValid || loading}
                >
                    {loading ? "Signing in..." : "Login"}
                </button>

            </form>

            <div className="demo-credentials">
                <h2>Demo Account</h2>
                <p>Email: admin@libraryhub.com</p>
                <p>Password: Library123</p>
            </div>

        </section>
    );
}

export default LoginPage;
