import React, { useState } from "react";

import "../../assets/bootstrap/css/bootstrap.min.css";
import "./Login.css";

// Función para validar un correo electrónico
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Función para validar una contraseña
const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passwordRegex.test(password);
};

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!validateEmail(email)) {
            newErrors.email = "Por favor, ingresa un correo válido.";
        }
        if (!validatePassword(password)) {
            newErrors.password = "La contraseña debe tener al menos 8 caracteres, incluyendo letras y números.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // Retorna true si no hay errores
    };

    const handleSubmitForm = (event) => {
        event.preventDefault();
        if (validateForm()) {
            console.log("Formulario válido:", { email, password });
        }
    };

    return (
        <div className="row" id="main">
            <div className="col-lg-6 login">
                <div className="login-content p-5">
                    <div className="login-header">
                        <img
                            src="/src/assets/img/sazonbox.svg"
                            alt="SazónBox"
                            className="login-logo"
                        />
                        <h3 className="login-title">Iniciar sesión</h3>
                    </div>
                    <h6 className="welcome-text">¡Bienvenido de nuevo!</h6>
                    <p className="login-description">
                        Introduce tu dirección de correo electrónico y contraseña para acceder.
                    </p>
                    <form className="login-form" onSubmit={handleSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="email">Correo electrónico</label>
                            <input
                                className="form-control"
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            {errors.email && (
                                <small className="error-message">{errors.email}</small>
                            )}
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                className="form-control"
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {errors.password && (
                                <small className="error-message">{errors.password}</small>
                            )}
                        </div>
                        <div className="form-actions">
                            <button
                                className="btn btn-theme"
                                type="submit"
                            >
                                Iniciar sesión
                            </button>
                            <a href="#l" className="forgot-link">
                                ¿Has olvidado tu contraseña?
                            </a>
                        </div>
                        <div className="social-login">
                            <img
                                src="/src/assets/img/icons8-logo-de-google.svg"
                                alt="Google"
                                className="google-icon"
                            />
                            <button className="btn btn-google">
                                Iniciar sesión con Google
                            </button>
                        </div>
                    </form>
                    <p className="register-prompt">
                        ¿No tienes una cuenta?{" "}
                        <a href="register.html" className="register-link">
                            Registrarse
                        </a>
                    </p>
                </div>
            </div>
            <div className="col-lg-6 d-none d-lg-inline-block">
                <div className="account-block" />
            </div>
        </div>
    );
};

export default Login;