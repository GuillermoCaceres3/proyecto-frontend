import React from 'react';

import ProductCard from '../ProductCard/ProductCard';  
import './KitsComponent.css'; 

const KitsComponent = () => {
    return (
        <div className="container py-4 py-xl-5">
            <div className="row mb-5" data-aos="fade-down" data-aos-duration="700" style={{ marginTop: '2.5rem' }}>
                <div className="col-md-8 col-xl-6 col-xxl-7 text-center mx-auto">
                    <h2 className="kit-title">Kits de ingredientes</h2>
                    <p className="kit-subtitle">Descubre la facilidad de cocinar con nuestros kits de ingredientes: frescos, medidos y listos para llevar a tu mesa sabores increíbles cada día.</p>
                </div>
            </div>
            <div className="row gy-4 row-cols-1 row-cols-md-2 row-cols-xl-3">
                <ProductCard
                    title="Especias"
                    description="Experimenta el sabor de las mejores especias frescas y molidas, perfectas para sazonar tus platillos favoritos. Desde sal, pimienta, ajo molido, entre otras."
                    imageSrc="src/assets/img/Ideas%20para%20organizar%20las%20especias%20en%20la%20cocina%20_%20Conkansei.jpeg?h=1838ba67bf74808ba3e856988c6adb58"
                />
                <ProductCard
                    title="Pastas"
                    description="Encuentra una selección de pastas y los ingredientes básicos para preparar una salsa tradicional, ideal para una comida llena de sabor."
                    imageSrc="src/assets/img/flat-lay-uncooked-pasta-mix-wooden-box.jpg?h=a12d9d9d089cc3a6b91cfefac64cd634"
                />
                <ProductCard
                    title="Asiaticos"
                    description="Explora la cocina asiática con ingredientes clave como salsa de soja, fideos y especias auténticas. Perfecto para quienes buscan sabores intensos y exóticos en casa."
                    imageSrc="src/assets/img/variety-defferent-many-ingredients-cooking-tasty-oriental-asian-food-top-view-with-copy-space-dark-background-toning.jpg?h=537694dc5622e7eac4a3842c1c1e6197"
                />
            </div>
            <div className="row">
                <div className="col" data-aos="zoom-in-down" data-aos-duration="750" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <h1 className="inspiration-title">Inspírate con nuestros kits disponibles</h1>
                    <a href="/kits" className="order-link">¡Ordena el tuyo ahora!</a>
                </div>
            </div>
        </div>
    );
};

export default KitsComponent;
