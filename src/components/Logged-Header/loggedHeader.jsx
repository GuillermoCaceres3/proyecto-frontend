import React from 'react';
import SazonLogo from '../../assets/HeaderImages/logo.svg';
import './loggedHeader.css';
import { useEffect, useState } from "react";
import axios from "axios";

function LoggedHeader(){

  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUserData() {
      try {
        const token = localStorage.getItem("token"); 
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data);
      } catch (error) {
        console.error("Error al obtener los datos del usuario:", error);
      }
    }

    fetchUserData();
  }, []);

    return(
      <>
<div>
  <nav className="navbar navbar-expand-md bg-body py-3 custom-navbar">
    <div className="container">
      <a
        className="navbar-brand d-flex align-items-center align-items-xxl-end"
        href="#"
      >
        <span className="d-flex justify-content-center align-items-center bs-icon-sm bs-icon-rounded bs-icon-semi-white me-2 bs-icon">
        <a href="/">
                <img
                  src={SazonLogo}
                  className="logo-img"
                  alt="SazónBox Logo"
                />
              </a>
        </span>
        <span className="text-center d-xxl-flex sazón-title">
          SazónBox
        </span>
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
            <a
              className="nav-link dropdown-toggle recetas-link"
              aria-expanded="false"
              data-bs-toggle="dropdown"
              href="#"
            >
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
            <a className="nav-link popular-link" href="/popular">Popular</a>
          </li>
          <li className="nav-item">
            <a className="nav-link kits-link" href="/kits">
              Kits de ingredientes
            </a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link active dropdown-toggle cultura-link"
              aria-expanded="false"
              data-bs-toggle="dropdown"
              href="#"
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
            <a className="nav-link dietas-link" href="/holiday">Recetas de temporada</a>
          </li>
          <li className="nav-item">
            <a className="nav-link foro-link" href="/forum">Foro</a>
          </li>
        </ul>
        <div className="navbar-buttons">
          <a
            className="btn btn-primary add-recipe-btn"
            role="button"
            href="/recipe-form"
          >
            Agregar receta
          </a>
          {user && (
            <a href="user.html" className="profile-link">
              <img
                src={user.photo} 
                alt={user.username}
                className="user-profile-img"
              />
            </a>
          )}
       
        </div>
      </div>
    </div>
  </nav>
</div>
 </>
    );
}

export default LoggedHeader;