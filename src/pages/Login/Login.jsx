import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/bootstrap/css/bootstrap.min.css";
import "./Login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        if (!email) {
            newErrors.email = "El correo es requerido.";
        }
        if (!password) {
            newErrors.password = "La contraseña es requerida.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmitForm = async (event) => {
        event.preventDefault();
        if (validateForm()) {
            setLoading(true);
            try {
                const response = await fetch("http://localhost:3000/api/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }), // Enviar email y password
                });

                if (!response.ok) {
                    const { message } = await response.json();
                    setErrors({ api: message || "Error de autenticación." });
                } else {
                    const data = await response.json();
                    console.log("Inicio de sesión exitoso:", data);

                    localStorage.setItem("token", data.token);

                    navigate("/logged-home.html");
                }
            } catch (error) {
                console.error("Error al comunicarse con la API:", error);
                setErrors({ api: "Error del servidor. Intenta más tarde." });
            } finally {
                setLoading(false);
            }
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
                                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                        </div>
                        {errors.api && <div className="alert alert-danger">{errors.api}</div>}
                        <div className="form-actions">
                            <button
                                className="btn btn-theme"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Iniciando sesión..." : "Iniciar sesión"}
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
                            <button className="btn-google" type="button">
                                Iniciar sesión con Google
                            </button>
                        </div>
                    </form>
                    <p className="register-prompt">
                        ¿No tienes una cuenta?{" "}
                        <a href="/register" className="register-link">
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