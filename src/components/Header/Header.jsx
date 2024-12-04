import React from 'react';
import './Header.css';
import SazonLogo from '../../assets/HeaderImages/logo.svg';

function Header() {
  return (
    <>
      <nav className="navbar navbar-expand-md bg-body py-3" >
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <span className="d-flex justify-content-center align-items-center bs-icon-sm bs-icon-rounded bs-icon-semi-white me-2 bs-icon">
              <img
                src={SazonLogo}
                className="logo-img"
                alt="SazónBox Logo"
              />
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
            <li className="nav-item">
            <a className="nav-link cultura-link" href="#">Recetas</a>
          </li>
              <li className="nav-item">
                <a className="nav-link" href="/popular">Popular</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/kits">Kits de ingredientes</a>
              </li>
              <li className="nav-item">
            <a className="nav-link cultura-link" href="/cultura">Culturas</a>
          </li>
              <li className="nav-item">
                <a className="nav-link" href="/holiday">Recetas de temporada</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/forum">Foro</a>
              </li>
            </ul>
            <div className="login-div">
              <a href="/login" className="login-link">Iniciar Sesión</a>
              <a className="btn btn-primary" role="button" href="/register">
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