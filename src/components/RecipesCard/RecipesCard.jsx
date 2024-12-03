import React from 'react';

import '../../assets/bootstrap/css/bootstrap.min.css';
import '../../assets/css/recipe-card.css';

import './RecipesCard.css';

const RecipesCard = ({ recipe }) => {
    const { title, description, author, prepTime, cookTime, servings, image, ingredients, steps, tags, videoUrl } = recipe;

    return (
        <div className="recipe-card">
            <h2 className="recipe-title">{title}</h2>
            <p className="recipe-description">{description}</p>
            <div className="recipe-meta">
                <img className="author-img" src={author.image} alt={author.name} />
                <p className="author-name">{`by ${author.name}`}</p>
                {author.exclusive && <p className="exclusive-badge">Exclusive</p>}
            </div>
            <div className="recipe-times">
                <p><strong>Prep Time:</strong> {prepTime}</p>
                <p><strong>Cook Time:</strong> {cookTime}</p>
                <p><strong>Servings:</strong> {servings}</p>
            </div>
            <div className="row">
                <div className="col-md-6">
                    <img className="img-fluid recipe-image" src={image} alt={title} />
                </div>
                <div className="col-md-6">
                    <h3>Ingredientes</h3>
                    <ul className="ingredients-list">
                        {ingredients.map((ingredient, index) => (
                            <li key={index}><strong>{ingredient.name}:</strong> {ingredient.quantity}</li>
                        ))}
                    </ul>
                    <h3>Pasos para la receta</h3>
                    <ol className="steps-list">
                        {steps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                    <div className="recipe-tags">
                        <h4>Tags:</h4>
                        {tags.map((tag, index) => (
                            <span key={index} className="badge tag">{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
            {videoUrl && (
                <div className="col-md-6 mb-4">
                    <iframe
                        width="100%"
                        height="315"
                        src={videoUrl}
                        title="YouTube video player"
                        frameBorder="0"
                        allowFullScreen
                    />
                </div>
            )}
        </div>
    );
};

export default RecipesCard;
