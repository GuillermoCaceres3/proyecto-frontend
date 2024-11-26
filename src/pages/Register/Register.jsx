import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/bootstrap/css/bootstrap.min.css";
import "./Register.css";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const validateForm = () => {
        const newErrors = {};
        if (!username) {
            newErrors.username = "El nombre de usuario es requerido.";
        }
        if (!email) {
            newErrors.email = "El correo es requerido.";
        } else if (!emailRegex.test(email)) {
            newErrors.email = "El formato del correo no es válido.";
        }
        if (!password) {
            newErrors.password = "La contraseña es requerida.";
        } else if (!passwordRegex.test(password)) {
            newErrors.password ="La contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula, un número y un carácter especial.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; 
    };

    const handleSubmitForm = async (event) => {
        event.preventDefault();
        if (validateForm()) {
            setLoading(true);
            try {
                const response = await fetch("http://localhost:3000/api/users/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username, email, password }),
                });

                if (!response.ok) {
                    const { message } = await response.json();
                    setErrors({ api: message || "Error al registrarse." });
                } else {
                    const data = await response.json();
                    console.log("Registro exitoso:", data);

                    navigate("/login");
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
            <div className="col-lg-6 register">
                <div className="register-content p-5">
                    <div className="register-header">
                        <img
                            src="/src/assets/img/sazonbox.svg"
                            alt="SazónBox"
                            className="register-logo"
                        />
                        <h3 className="register-title">Registrarse</h3>
                    </div>
                    <h6 className="welcome-text">¡Únete a nuestra comunidad de amantes de la cocina!</h6>
                    <p className="register-description">
                        Regístrate para descubrir recetas deliciosas, personalizar tus planes y acceder a beneficios exclusivos. ¡Empieza hoy a cocinar como un chef! 🍲
                    </p>
                    <form className="register-form" onSubmit={handleSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="username">Nombre de usuario</label>
                            <input
                                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            {errors.username && (
                                <div className="invalid-feedback">{errors.username}</div>
                            )}
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Correo electrónico</label>
                            <input
                                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            {errors.email && (
                                <div className="invalid-feedback">{errors.email}</div>
                            )}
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
                            {errors.password && (
                                <div className="invalid-feedback">{errors.password}</div>
                            )}
                        </div>
                        {errors.api && <div className="alert alert-danger">{errors.api}</div>}
                        <div className="form-actions">
                            <button
                                className="btn btn-theme"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Registrando..." : "Registrarse"}
                            </button>
                        </div>
                        <div className="social-register">
                            <img
                                src="/src/assets/img/icons8-logo-de-google.svg"
                                alt="Google"
                                className="google-icon"
                            />
                            <button className="btn-google" type="button">
                                Registrarse con Google
                            </button>
                        </div>
                    </form>
                    <p className="login-prompt">
                        ¿Ya tienes una cuenta?{" "}
                        <a href="/login" className="login-link">
                            Inicia sesión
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

export default Register;