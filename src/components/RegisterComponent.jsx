import React, { useState } from "react";
import { registerUser } from '../api';

const RegisterComponent = ({ switchToLogin }) => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        try {
            await registerUser({ username, email, password });
            setMessage("✅ Registration successful! You can now log in.");
        } catch (err) {
            const errMsg = (err && err.message) ? err.message : '';
            let friendly = `❌ Registration failed: ${errMsg || 'Please try again.'}`;
            if (/username/i.test(errMsg)) {
                friendly = 'Username already exists. Please choose another username.';
            } else if (/email/i.test(errMsg)) {
                friendly = 'Email already registered. Try logging in or use a different email.';
            }
            setMessage(friendly);
        }
    };

    const isError = message && message.startsWith('❌');

    return (
        <div className="auth-background">
        <div className="register-container fade-in">
            <h2>Create an Account</h2>
            <form onSubmit={handleRegister}>
            <input
                type="text"
                value={username}
                placeholder="👨‍💻 Username"
                onChange={(e) => setUsername(e.target.value)}
                required
            />
            <input
                type="email"
                value={email}
                placeholder="✉️ Email"
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                type="password"
                value={password}
                placeholder="🔑 Password"
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <button type="submit">Register</button>
            </form>

            {message && <p className={isError ? "error" : "success"}>{message}</p>}
            <p className="switch-text">
                Already have an account?{" "}
                <button className="link" onClick={switchToLogin}>
                    Log in
                </button>
            </p>
        </div>
        </div>
    );
};
export default RegisterComponent;