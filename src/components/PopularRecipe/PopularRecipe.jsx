import React from "react";
import "./PopularRecipe.css";

const recipes = [
    {
        id: "desc1",
        img: "src/assets/img/Seafood Pizza Delicacy.jpeg",
        alt: "Receta 1",
        title: "Pizza de Mariscos",
        description:
            "Una deliciosa pizza con camarones y calamares, perfecta para los amantes del mar.",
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
        servings: "6",
        tags: "Pizza, Mariscos, Italiana",
        author: "Chef Marino",
    },
    {
        id: "desc2",
        img: "src/assets/img/kaboompics_classic-steak-with-golden-fries-and-rich-gravy-dip-grilled-tomatoes-37392.jpg",
        alt: "Receta 2",
        title: "Steak Clásico",
        description:
            "Un suculento corte de carne acompañado de papas fritas doradas y gravy.",
        ingredients: [
            "2 bistecs de res",
            "Papas fritas",
            "Gravy",
            "Sal y pimienta al gusto",
        ],
        steps: [
            "Sazona los bistecs con sal y pimienta.",
            "Calienta una sartén y cocina los bistecs al punto deseado.",
            "Prepara las papas fritas hasta que estén doradas.",
            "Sirve los bistecs con las papas fritas y acompaña con gravy.",
        ],
        prepTime: "15 minutos",
        cookTime: "20 minutos",
        servings: "2",
        tags: "Carne, Clásico, Gravy",
        author: "Chef Gourmet",
    },
    {
        id: "desc3",
        img: "src/assets/img/kaboompics_gluten-free-red-bean-brownie-with-peanut-butter-4445.jpg",
        alt: "Receta 3",
        title: "Brownie Clásico",
        description:
            "Un postre suave y chocolatoso, perfecto para los amantes del dulce.",
        ingredients: [
            "200 g de chocolate oscuro",
            "150 g de mantequilla",
            "200 g de azúcar",
            "3 huevos",
            "100 g de harina",
            "1 cucharadita de esencia de vainilla",
        ],
        steps: [
            "Precalienta el horno a 180°C.",
            "Derrite el chocolate y la mantequilla juntos.",
            "Añade el azúcar, los huevos, la harina y la vainilla, mezclando bien.",
            "Vierte la mezcla en un molde engrasado.",
            "Hornea durante 25-30 minutos.",
        ],
        prepTime: "10 minutos",
        cookTime: "30 minutos",
        servings: "8",
        tags: "Postre, Chocolate, Clásico",
        author: "Chef Pastelero",
    },
    {
        id: "desc4",
        img: "src/assets/img/side-view-california-roll-with-crab-meat-cucumber-tobiko-caviar-ginger-soy-sauce-board.jpg",
        alt: "Receta 4",
        title: "California Roll",
        description:
            "Un rollo de sushi relleno de cangrejo, pepino y aguacate, ideal para disfrutar en cualquier ocasión.",
        ingredients: [
            "2 tazas de arroz para sushi",
            "Alga nori",
            "100 g de carne de cangrejo",
            "1 aguacate",
            "1 pepino",
            "Salsa de soya y jengibre (para servir)",
        ],
        steps: [
            "Cocina el arroz y sazónalo con vinagre de arroz.",
            "Coloca una hoja de nori sobre una esterilla y extiende el arroz.",
            "Añade carne de cangrejo, aguacate y pepino.",
            "Enrolla con cuidado y corta en piezas iguales.",
            "Sirve con salsa de soya y jengibre.",
        ],
        prepTime: "20 minutos",
        cookTime: "10 minutos",
        servings: "4",
        tags: "Sushi, Japonés, Fresco",
        author: "Chef Oriental",
    },
    {
        id: "desc5",
        img: "src/assets/img/bottom-view-penovani-khachapuri-wood-board-dark-red-table-georgian-cuisine.jpg",
        alt: "Receta 5",
        title: "Khachapuri Penovani",
        description:
            "Un delicioso pan georgiano relleno de queso, ideal para compartir.",
        ingredients: [
            "200 g de masa de hojaldre",
            "150 g de queso sulguni (o mozzarella)",
            "1 huevo",
            "30 g de mantequilla",
        ],
        steps: [
            "Precalienta el horno a 180°C.",
            "Extiende la masa de hojaldre y colócala en un molde.",
            "Rellena con queso y dobla los bordes hacia el centro.",
            "Unta el huevo batido sobre la masa para darle brillo.",
            "Hornea durante 25 minutos o hasta que esté dorado.",
        ],
        prepTime: "15 minutos",
        cookTime: "25 minutos",
        servings: "4",
        tags: "Pan, Georgiano, Queso",
        author: "Chef Cultural",
    },
    {
        id: "desc6",
        img: "src/assets/img/kaboompics_assorted-fries-with-parmesan-and-creamy-dip-37395.jpg",
        alt: "Receta 6",
        title: "Patatas Fritas con Queso",
        description:
            "Crujientes papas fritas con un toque de queso parmesano y una deliciosa salsa cremosa.",
        ingredients: [
            "500 g de papas",
            "50 g de queso parmesano rallado",
            "Aceite para freír",
            "Sal al gusto",
            "Salsa cremosa (opcional)",
        ],
        steps: [
            "Pela las papas y córtalas en tiras.",
            "Fríelas en aceite caliente hasta que estén doradas.",
            "Escurre el exceso de aceite y espolvorea el queso parmesano.",
            "Acompaña con la salsa cremosa y sirve caliente.",
        ],
        prepTime: "10 minutos",
        cookTime: "15 minutos",
        servings: "4",
        tags: "Acompañamiento, Papas, Queso",
        author: "Chef Casual",
    },
    {
        id: "desc7",
        img: "src/assets/img/kaboompics_homemade-cinnamon-rolls-17525.jpg",
        alt: "Receta 7",
        title: "Rollos de Canela",
        description:
            "Suaves y esponjosos rollos de canela perfectos para un desayuno o merienda.",
        ingredients: [
            "500 g de harina",
            "200 ml de leche",
            "100 g de azúcar",
            "1 huevo",
            "50 g de mantequilla",
            "2 cucharaditas de canela en polvo",
            "100 g de azúcar morena",
        ],
        steps: [
            "Prepara la masa mezclando harina, leche, azúcar, huevo y mantequilla.",
            "Deja reposar la masa durante 1 hora.",
            "Extiende la masa, espolvorea con canela y azúcar morena, y enrolla.",
            "Corta en porciones y hornea a 180°C durante 20-25 minutos.",
            "Sirve calientes y glaseados si lo deseas.",
        ],
        prepTime: "1 hora 20 minutos",
        cookTime: "25 minutos",
        servings: "8",
        tags: "Panadería, Dulce, Clásico",
        author: "Chef Dulce",
    },
    {
        id: "desc8",
        img: "src/assets/img/caesar-salad-with-croutons.jpg",
        alt: "Receta 8",
        title: "Ensalada César",
        description:
            "Una ensalada clásica con lechuga fresca, crutones y aderezo César.",
        ingredients: [
            "1 lechuga romana",
            "50 g de queso parmesano rallado",
            "Crutones",
            "Aderezo César",
            "Pechuga de pollo (opcional)",
        ],
        steps: [
            "Lava y corta la lechuga en trozos.",
            "Añade los crutones y el queso parmesano.",
            "Mezcla con el aderezo César.",
            "Agrega pollo a la parrilla si lo deseas y sirve.",
        ],
        prepTime: "10 minutos",
        cookTime: "0 minutos",
        servings: "4",
        tags: "Ensalada, Saludable, Clásico",
        author: "Chef Ligero",
    },
    {
        id: "desc9",
        img: "src/assets/img/kaboompics_gingerbread-man-14233.jpg",
        alt: "Receta 9",
        title: "Galletas Navideñas",
        description:
            "Divertidas y deliciosas galletas de jengibre perfectas para las fiestas.",
        ingredients: [
            "300 g de harina",
            "150 g de azúcar moreno",
            "100 g de mantequilla",
            "1 huevo",
            "2 cucharaditas de jengibre en polvo",
            "1 cucharadita de canela",
            "1 cucharadita de bicarbonato",
        ],
        steps: [
            "Mezcla la harina, azúcar, jengibre, canela y bicarbonato.",
            "Añade la mantequilla y el huevo para formar una masa.",
            "Refrigera la masa durante 30 minutos.",
            "Extiende la masa y corta las galletas en forma de muñecos.",
            "Hornea a 180°C durante 10-12 minutos.",
        ],
        prepTime: "20 minutos",
        cookTime: "12 minutos",
        servings: "20 galletas",
        tags: "Navidad, Postre, Galletas",
        author: "Chef Festivo",
    },

];

const RecipeCard = ({ recipe }) => {
    return (
        <div className="col-12 col-md-4 item position-relative">
            <a href={`#${recipe.id}`}>
                <img
                    className="img-fluid"
                    src={recipe.img}
                    alt={recipe.alt}
                    width="100%"
                />
                <div className="overlay">
                    <span className="badge bg-dark text-white p-2">
                        ¡Haz clic para ver la receta!
                    </span>
                </div>
            </a>
        </div>
    );
};

const RecipeDescription = ({ recipe }) => {
    return (
        <div id={recipe.id} className="description">
            <h4>{recipe.title}</h4>
            <p>
                <strong>Descripción:</strong> {recipe.description}
            </p>
            <h5 className="ing-p">Ingredientes:</h5>
            <ul className="list-i">
                {recipe.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>
            <h5 className="ing-p">Pasos:</h5>
            <ol>
                {recipe.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ol>
            <p>
                <strong>Tiempo de preparación:</strong> {recipe.prepTime}
            </p>
            <p>
                <strong>Tiempo de cocción:</strong> {recipe.cookTime}
            </p>
            <p>
                <strong>Porciones:</strong> {recipe.servings}
            </p>
            <p>
                <strong>Etiquetas:</strong> {recipe.tags}
            </p>
            <p>
                <strong>Autor:</strong> {recipe.author}
            </p>
            <a className="close" href="#close">
                Cerrar
            </a>
        </div>
    );
};

const PopularRecipe = () => {
    const rows = [];
    for (let i = 0; i < recipes.length; i += 3) {
        rows.push(recipes.slice(i, i + 3));
    }

    return (
        <>
            {rows.map((row, rowIndex) => (
                <div key={rowIndex} className="recipe-row">
                    <div className="row gx-2 gy-2 row-cols-1 row-cols-md-3 gy-4 photos row-cols-auto">
                        {row.map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                    <div className="row descriptions mt-3">
                        {row.map((recipe) => (
                            <RecipeDescription key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                </div>
            ))}
        </>
    );
};

export default PopularRecipe;