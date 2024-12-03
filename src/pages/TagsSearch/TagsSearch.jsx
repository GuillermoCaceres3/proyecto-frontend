import React from "react";
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './TagsSearch.css';

const TagsSearch = () => {
    const relatedRecipes = [
        {
            id: 1,
            image: "src/assets/img/bunuelos-navidenos.jpg",
            title: "Pizza de Mariscos",
            rating: "5.0/5.0",
            description: "Una deliciosa pizza con camarones y calamares, perfecta para los amantes del mar.",
            ingredients: [
                "200 g de masa para pizza",
                "150 g de camarones",
                "100 g de calamares",
                "100 g de queso mozzarella",
                "Salsa de tomate",
                "Especias al gusto",
            ],
            steps: [
                "Precalienta el horno a 200°C.",
                "Extiende la masa y úntala con salsa de tomate.",
                "Agrega el queso mozzarella, camarones y calamares.",
                "Hornea durante 15 minutos.",
                "Sirve caliente y disfruta.",
            ],
            prepTime: "10 minutos",
            cookTime: "15 minutos",
            servings: 6,
            tags: ["Pizza", "Mariscos", "Italiana"],
            author: "Chef Marino",
        },
        {
            id: 2,
            title: "Tacos de Carnitas",
            rating: "4.8/5.0",
            description: "Tacos con carnitas jugosas y salsa fresca, ideales para un almuerzo sabroso.",
            ingredients: [
                "500 g de cerdo",
                "2 cucharadas de aceite",
                "1 cebolla",
                "Jugo de naranja",
                "Tortillas de maíz",
                "Cilantro y cebollín",
            ],
            steps: [
                "Cocina la carne de cerdo en aceite hasta que esté dorada.",
                "Agrega el jugo de naranja y cocina hasta que se desmenuce.",
                "Calienta las tortillas y sirve con cebollín y cilantro fresco.",
            ],
            prepTime: "15 minutos",
            cookTime: "45 minutos",
            servings: 4,
            tags: ["Tacos", "Carnitas", "Mexicana"],
            author: "Chef González",
        },
        {
            id: 3,
            title: "Ensalada César",
            rating: "4.5/5.0",
            description: "Una clásica ensalada César con pollo a la parrilla y aderezo cremoso.",
            ingredients: [
                "2 pechugas de pollo",
                "Lechuga romana",
                "Croutons",
                "Queso parmesano rallado",
                "Aderezo César",
            ],
            steps: [
                "Cocina el pollo a la parrilla y córtalo en tiras.",
                "Mezcla la lechuga con los croutons y el queso parmesano.",
                "Agrega el pollo y el aderezo al gusto.",
            ],
            prepTime: "10 minutos",
            cookTime: "15 minutos",
            servings: 2,
            tags: ["Ensalada", "Pollo", "Clásica"],
            author: "Chef Martínez",
        },
        {
            id: 4,
            title: "Sopa de Tomate",
            rating: "4.7/5.0",
            description: "Sopa de tomate cremosa y deliciosa, perfecta para días fríos.",
            ingredients: [
                "1 kg de tomates maduros",
                "1 cebolla",
                "Ajo al gusto",
                "Crema de leche",
                "Albahaca fresca",
            ],
            steps: [
                "Cocina los tomates, cebolla y ajo hasta que estén tiernos.",
                "Licúa la mezcla y agrega la crema de leche.",
                "Sirve con albahaca fresca y pan tostado.",
            ],
            prepTime: "10 minutos",
            cookTime: "30 minutos",
            servings: 4,
            tags: ["Sopa", "Tomate", "Vegetariana"],
            author: "Chef López",
        },
        {
            id: 5,
            title: "Sushi de Atún",
            rating: "5.0/5.0",
            description: "Sushi fresco con atún y arroz vinagrado, ideal para los amantes del sushi.",
            ingredients: [
                "300 g de atún fresco",
                "2 tazas de arroz para sushi",
                "Alga nori",
                "Vinagre de arroz",
                "Wasabi y salsa de soya",
            ],
            steps: [
                "Cocina el arroz para sushi y mézclalo con vinagre de arroz.",
                "Corta el atún en láminas delgadas.",
                "Forma los rollos con el arroz, el atún y el alga nori.",
            ],
            prepTime: "20 minutos",
            cookTime: "0 minutos",
            servings: 4,
            tags: ["Sushi", "Atún", "Japonesa"],
            author: "Chef Yamamoto",
        }
    ];

    return (
        <>
            <Header />
            <div className="tags-search-container">
                <div className="page-intro">
                    <h2>Recetas Relacionadas</h2>
                    <p>Estas fueron las recetas encontradas basadas en tu búsqueda:</p>
                </div>
                <div className="results-grid">
                    {relatedRecipes.map((recipe) => (
                        <div key={recipe.id} className="recipe-card">
                            <img
                                className="recipe-image"
                                src={recipe.image}
                                alt={recipe.title}
                            />
                            <h3 className="recipe-title">{recipe.title}</h3>
                            <p className="recipe-description">{recipe.description}</p>
                            <h4>Ingredientes:</h4>
                            <ul>
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index}>{ingredient}</li>
                                ))}
                            </ul>
                            <h4>Pasos:</h4>
                            <ol>
                                {recipe.steps.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                            <p><strong>Tiempo de preparación:</strong> {recipe.prepTime}</p>
                            <p><strong>Tiempo de cocción:</strong> {recipe.cookTime}</p>
                            <p><strong>Porciones:</strong> {recipe.servings}</p>
                            <p><strong>Etiquetas:</strong> {recipe.tags.join(", ")}</p>
                            <p><strong>Autor:</strong> {recipe.author}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default TagsSearch;
