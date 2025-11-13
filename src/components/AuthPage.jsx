import React, { useState } from 'react';
import LoginComponent from './LoginComponent';
import RegisterComponent from './RegisterComponent';

const AuthPage = ({ onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="auth-container">
            {isLogin ? (
                <LoginComponent
                    onLoginSuccess={onLoginSuccess}
                    switchToRegister={() => setIsLogin(false)}
                />
            ) : (
                <RegisterComponent switchToLogin={() => setIsLogin(true)} />
            )}
        </div>
    );
};

export default AuthPage;