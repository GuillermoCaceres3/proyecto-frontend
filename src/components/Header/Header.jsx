import React from 'react';
import './Header.css';
import SazonLogo from '../../assets/HeaderImages/logo.svg';

function Header() {
  return (
    <>
      <nav className="navbar navbar-expand-md bg-body py-3" >
        <div className="container">
<<<<<<< HEAD
          <a className="navbar-brand d-flex align-items-center" href="#">
            <span className="d-flex justify-content-center align-items-center bs-icon-sm bs-icon-rounded bs-icon-semi-white me-2 bs-icon">
              <img
                src={SazonLogo}
                className="logo-img"
                alt="SazónBox Logo"
              />
=======
          <a className="navbar-brand d-flex align-items-center">
            <span className="d-flex justify-content-center align-items-center bs-icon-sm bs-icon-rounded bs-icon-semi-white me-2 bs-icon">
            <a href="/">
                <img
                  src={SazonLogo}
                  className="logo-img"
                  alt="SazónBox Logo"
                />
              </a>
>>>>>>> refs/remotes/origin/main
            </span>
            <span className="brand-text">SazónBox</span>
          </a>
          <button
            data-bs-toggle="collapse"
            data-bs-target="#navcol-3"
            className="navbar-toggler"
          >
            <span className="visually-hidden">Toggle navigation</span>
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navcol-3">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" aria-expanded="false" data-bs-toggle="dropdown" href="#">
                  Recetas
                </a>
                <div className="dropdown-menu">
                  <a className="dropdown-item" href="#">Desayuno</a>
                  <a className="dropdown-item" href="#">Almuerzo</a>
                  <a className="dropdown-item" href="#">Cena</a>
                  <a className="dropdown-item" href="#">Aperitivos</a>
                  <a className="dropdown-item" href="#">Postres</a>
                </div>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/popular">Popular</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/kits">Kits de ingredientes</a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  aria-expanded="false"
                  data-bs-toggle="dropdown"
                  href="cultura.html"
                  data-bs-target="cultura.html"
                >
                  Cultura
                </a>
                <div className="dropdown-menu">
                  <a className="dropdown-item" href="#">Italiana</a>
                  <a className="dropdown-item" href="#">Mexicana</a>
                  <a className="dropdown-item" href="#">Japonesa</a>
                  <a className="dropdown-item" href="#">Salvadoreña</a>
                  <a className="dropdown-item" href="#">India</a>
                </div>
              </li>
              <li className="nav-item">
<<<<<<< HEAD
                <a className="nav-link" href="/holiday">Celebraciones</a>
=======
                <a className="nav-link" href="/holiday">Recetas de temporada</a>
>>>>>>> refs/remotes/origin/main
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/forum">Foro</a>
              </li>
            </ul>
            <div className="login-div">
<<<<<<< HEAD
              <a href="login.html" className="login-link-i">Iniciar Sesión</a>
              <a className="btn btn-primary" role="button" href="signup.html">
=======
              <a href="/login" className="login-link">Iniciar Sesión</a>
              <a className="btn btn-primary" role="button" href="/register">
>>>>>>> refs/remotes/origin/main
                Registrarse
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>

  );
}

export default Header;