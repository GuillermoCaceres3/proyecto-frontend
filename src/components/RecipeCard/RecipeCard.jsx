import React from 'react';

import { Button } from 'react-bootstrap';
import './RecipeCard.css';

const RecipeCard = ({ image, title, buttonText }) => (
  <div className='col'>
  <div className="card">
    <img className="card-img w-100 d-block" src={image} alt={title} />
    <div className="card-img-overlay d-flex align-items-end align-content-end flex-wrap align-items-xxl-end">
      <h4 className="recipe-title">{title}</h4>
      <Button className="recipe-button" variant="warning">
        {buttonText} &nbsp;&rarr;
      </Button>
    </div>
    </div>
  </div>
);

export default RecipeCard;
