import React from 'react';

import { Button } from 'react-bootstrap';
import './HeroSection.css';

const HeroSection = () => (
  <div className="hero-section">
    <img
      className="hero-image d-block d-md-none"
      src="src/assets/img/top-view-table-full-delicious-food-assortment.jpg"
      alt="Italian Food Mobile"
    />
    <img
      className="hero-image d-none d-md-block"
      src="src/assets/img/top-view-table-full-delicious-food-assortment.jpg"
      alt="Italian Food Desktop"
    />
    <div className="hero-content d-flex flex-column align-items-start p-4 card-content-half p-xl-5">
      <h4 className="fs-1 mt-md-auto hero-title">Sumérgete en los sabores de Italia</h4>
      <p className="hero-description">
        Descubre las recetas que capturan la esencia italiana: desde pastas irresistibles hasta pizzas con auténtico sabor italiano.
      </p>
      <Button className="explore-button mt-md-auto btn btn-primary" variant="primary">
        Explora Recetas Italianas &nbsp;&rarr;
      </Button>
    </div>
  </div>
);

export default HeroSection;