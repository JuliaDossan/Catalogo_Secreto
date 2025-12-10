import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.png";
import "./WelcomePage.css";

const WelcomePage = () => {
    const navigate = useNavigate();

    const handleLoginClick = () => {
        navigate('/login');
    };

    const handleSignupClick = () => {
        navigate('/cadastrar');
    };

    return (
        <div className="welcome-container">
            <img src={Logo} className="welcome-logo" />

            <div className="welcome-buttons">
                <button onClick={handleLoginClick}>Login</button>
            </div>
            <div className="welcome-buttons">
                <button onClick={handleSignupClick}>Cadastre-Se</button>
            </div>
        </div>
    );
}

export default WelcomePage;