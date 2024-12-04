import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/bootstrap/css/bootstrap.min.css";
import "./Login.css";
import { validateLoginForm } from "../../validators/loginValidator";
import { loginUser } from "../../services/loginService";
import { GoogleLogin } from '@react-oauth/google';
import axios from "axios";


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();


    const handleSubmitForm = async (event) => {
        event.preventDefault();
    
        if (validateLoginForm) {
          setLoading(true);
          try {
            const token = await loginUser(email, password);
    
            if (token) {
              navigate("/forum");
            }
          } catch (error) {
            if (error.response) {
              setErrors({ api: error.response.data.message || "Error de autenticación." });
            } else {
              setErrors({ api: "Error del servidor. Intenta más tarde." });
            }
          } finally {
            setLoading(false);
          }
        }
      };

      const handleGoogleSuccess = async (response) => {
        try {
          const googleToken = response.credential;
      
          const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/users/auth/google`, {
            token: googleToken,
          });
          
          localStorage.setItem('token', data.token);
          navigate("/forum");
      
        } catch (error) {
          console.error("Error en login con Google:", error);
      
          if (error.response) {
            console.error("Detalles del error del backend:", error.response.data);
            setErrors({ api: error.response.data.message || "Error de autenticación." });
          } else {
            setErrors({ api: "Error del servidor. Intenta más tarde." });
          }
        }
      };

    return (
        <div className="row" id="main">
            <div className="col-lg-6 login">
                <div className="login-content p-5">
                    <div className="login-header">
                    <a href="/">
                        <img
                            src="/src/assets/img/sazonbox.svg"
                            alt="SazónBox"
                            className="register-logo"
                        />
                    </a>  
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
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={(error) => console.log("Error en Google Login:", error)}
                                useOneTap
                            />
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
}

export default Login;