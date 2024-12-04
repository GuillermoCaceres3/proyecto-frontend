import React, { useState, useEffect } from "react";
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './TagsSearch.css';
import axios from "axios";  
import { useParams } from "react-router-dom";

const TagsSearch = () => {
    const { tag } = useParams();  
    const [relatedRecipes, setRelatedRecipes] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState(null);  

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const token = localStorage.getItem("token"); 
                const response = await axios.get(`http://localhost:3000/api/recipes/tag/${tag}`, {
                    headers: { Authorization: `Bearer ${token}` },
                  });
                setRelatedRecipes(response.data);  
                setLoading(false);
            } catch (err) {
                setError("Error al obtener las recetas.");
                setLoading(false);
            }
        };

        fetchRecipes();
    }, [tag]);  

    if (loading) {
        return <p>Cargando recetas...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
        <Header />
        <div className="tags-search-container">
            <div className="page-intro">
                <h2>Recetas Relacionadas</h2>
                <p>Estas son las recetas encontradas basadas en tu búsqueda de "{tag}":</p>
            </div>
            <div className="results-grid">
                {relatedRecipes.length > 0 ? (
                    relatedRecipes.map((recipe) => (
                        console.log(recipe.photos[0]),
                        <div key={recipe.id} className="recipe-card">
                            <img
                                className="recipe-image"
                                src={recipe.photos[0] ? `http://localhost:3000${(recipe.photos[0])}` : '/default-image.jpg'}
                                />
                            <h3 className="recipe-title">{recipe.title}</h3>
                            <p className="recipe-description">{recipe.description}</p>
                            <h4>Ingredientes</h4>
                            <ul>
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index}>
                                        {ingredient.name} - {ingredient.quantity} {ingredient.unit}
                                    </li>
                                ))}
                            </ul>
                            <h4>Pasos</h4>
                            <ol>
                                {recipe.steps.map((step, index) => (
                                    <li key={index}>
                                        {step.stepNumber}. {step.instruction}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ))
                ) : (
                    <p>No se encontraron recetas para este tag.</p>
                )}
            </div>
        </div>
        <Footer />
    </>
    
    );
};

export default TagsSearch;
