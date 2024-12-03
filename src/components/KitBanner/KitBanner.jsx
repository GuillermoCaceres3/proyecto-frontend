import React from "react";
import "./KitBanner.css";

const KitBanner = () => (
    <section>
        <div className="kit-banner">
            <div className="container-k h-100">
                <div className="row h-100">
                    <div className="col-md-6 col-xxl-5 d-flex justify-content-center align-items-center kit-col">
                        <div className="kit-banner-container">
                            <h1 className="kit-banner-title">
                                <span>Cocina sin complicarte</span>
                            </h1>
                            <p className="kit-banner-description">
                                Ahorra tiempo y esfuerzo, sin perder el toque especial en cada plato. ¡Recibe ingredientes de calidad listos para usar!
                            </p>
                            <a className="kit-banner-button" href="#kits-ingredientes">
                                Aprovecha nuestras opciones
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default KitBanner;
