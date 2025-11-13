import React, { useState } from "react";
import { loginUser } from '../api';

const LoginComponent = ({ onLoginSuccess, switchToRegister }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const data = await loginUser({ username, password });
            if (data && data.token) {
                localStorage.setItem("token", data.token);
                onLoginSuccess();
            } else {
                throw new Error('No token returned');
            }
        } catch(err) {
            setError(err.message || "Invalid username or password. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-background">
        <div className="login-container fade-in">
            <h2>🔐 Welcome Back</h2>
            <form onSubmit={handleLogin}>
            <input
                type="text"
                value={username}
                placeholder="👤 Username"
                onChange={(e) => setUsername(e.target.value)}
                required
            />
            <input
                type="password"
                value={password}
                placeholder="🔒 Password"
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button type="submit" disabled={loading}>{loading ? 'Logging in…' : 'Login'}</button>
            </form>
            {error && <p className="error">{error}</p>}

            <p className="switch-text">
                Don't have an account?{" "}
                <button className="link" onClick={switchToRegister}>
                    Register here
                </button>
            </p>
        </div>
        </div>
    );
};

export default LoginComponent;