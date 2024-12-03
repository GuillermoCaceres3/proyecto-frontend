import React from "react";
import "./KitsProducts.css"; 

const kits = [
    {
        title: "Kit de frutas y vegetales",
        description: "Incluye: Manzanas, Fresas, Peras, Cebollas, Chiles, Tomates.",
        price: "$7.99",
        image: "src/assets/img/oranges-green-red-apples.jpg",
    },
    {
        title: "Kit de carnes",
        description: "Incluye: Carne de res, Carne de cerdo, Pollo, Chorizos, Salchichas, Longanizas.",
        price: "$25.00",
        image: "src/assets/img/fresh-packaged-pork-meat-isolated-white-background.jpg",
    },
    {
        title: "Kit de salsas",
        description: "Incluye: Salsa de tomate, Salsa BBQ, Crema de champiñones, Salsa verde.",
        price: "$7.50",
        image: "src/assets/img/closeup-shot-various-sauces-glass-jars.jpg",
    },
    {
        title: "Kit de pastas",
        description: "Incluye: Espaguetis, Lasagna, Raviolis, Fetuccine, Rigatoni, Coditos.",
        price: "$10.75",
        image: "src/assets/img/flat-lay-uncooked-pasta-mix-wooden-box.jpg",
    },
    {
        title: "Kit de especias",
        description: "Incluye: Sal, Pimienta, Ajo molido, Curcuma, Paprika, Canela, Nuez moscada molida.",
        price: "$6.99",
        image: "src/assets/img/Ideas para organizar las especias en la cocina _ Conkansei.jpeg",
    },
    {
        title: "Kit de cocina asiática",
        description: "Incluye: Tallarines, Salsa de soya, Algas noris, Cebollin, Arroz, Vinagre.",
        price: "$18.25",
        image: "src/assets/img/variety-defferent-many-ingredients-cooking-tasty-oriental-asian-food-top-view-with-copy-space-dark-background-toning.jpg",
    },
];

const KitsProducts = () => {
    return (
        <div className="kits-container">
            {kits.map((kit, index) => (
                <div className="kit-card" key={index}>
                    <img src={kit.image}  className="kit-image" />
                    <div className="kit-content">
                        <h4 className="kit-title">{kit.title}</h4>
                        <p className="kit-description">{kit.description}</p>
                        <div className="kit-footer">
                            <button className="btn kit-button">
                                Comprar Kit
                                <i className="fa fa-shopping-cart cart-icon"></i>
                            </button>
                            <span className="kit-price">{kit.price}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default KitsProducts;
