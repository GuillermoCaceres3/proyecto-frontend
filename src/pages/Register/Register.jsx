import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/bootstrap/css/bootstrap.min.css";
import "./Register.css";
import { validateRegisterForm } from "../../validators/registerValidator";
import { registerUser } from "../../services/registerService";
import { GoogleLogin } from '@react-oauth/google';
import axios from "axios";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmitForm = async (event) => {
        event.preventDefault();

        if (validateRegisterForm) {
            setLoading(true);  

            try {
                const data = await registerUser(username, email, password);
                console.log("Registro exitoso:", data);
                navigate("/login"); 

            } catch (error) {
                setErrors({ api: error.message });
                console.log(error);  
            } finally {
                setLoading(false);  
            }
        }
    };

    const handleGoogleSuccess = async (response) => {
        try {
            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/users/auth/register-google`, {
                googleToken: response.credential,  
            });
    
            console.log("Registro exitoso con Google:", data);
            navigate("/login");  
        } catch (error) {
            setErrors({ api: error.response ? error.response.data.message : error.message });
            console.log("Error en registro con Google:", error);
        }
    };

    return (
        <div className="row" id="main">
            <div className="col-lg-6 register">
                <div className="register-content p-5">
                    <div className="register-header">
                        <a href="/">
                        <img
                            src="/src/assets/img/sazonbox.svg"
                            alt="SazónBox"
                            className="register-logo"
                        />
                        </a>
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
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={(error) => console.log("Error en Google Login:", error)}
                                useOneTap  
                            />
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