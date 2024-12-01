import React from 'react';

import { Button } from 'react-bootstrap';
import './RecipeCard.css';

const RecipeCard = ({ image, title, buttonText }) => (
  <div className="recipe-card">
    <img className="recipe-image" src={image} alt={title} />
    <div className="recipe-content">
      <h4 className="recipe-title">{title}</h4>
      <Button className="recipe-button" variant="warning">
        {buttonText} &nbsp;&rarr;
      </Button>
    </div>
  </div>
);

export default RecipeCard;
