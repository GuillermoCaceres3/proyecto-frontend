import React from 'react';

import RecipeCard from '../RecipeCard/RecipeCard';
import './RecipesGrid.css';

const RecipesGrid = () => (
  <div className="recipes-grid">
    <RecipeCard
      image="src/assets/img/Diseño%20sin%20título%20(6).png"
      title="Aprende a preparar el desayuno perfecto"
      buttonText="Ver Desayunos"
    />
    <RecipeCard
      image="src/assets/img/Diseño%20sin%20título%20(5).png"
      title="Recetas navideñas disponibles"
      buttonText="Descubrir especiales"
    />
  </div>
);

export default RecipesGrid;
