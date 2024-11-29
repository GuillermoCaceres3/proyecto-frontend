import React, { useEffect } from "react";

import "../../assets/bootstrap/css/bootstrap.min.css";
import "../../assets/css/Simple-Slider-swiper-bundle.min.css";
import "../../assets/css/Simple-Slider.css";
import "./SimpleSlider.css";

const SimpleSlider = () => {
    useEffect(() => {
        const scripts = [
            "https://code.jquery.com/jquery-3.6.0.min.js", // Cargar jQuery desde un CDN
            "src/assets/js/Simple-Slider-swiper-bundle.min.js",
            "src/assets/js/Simple-Slider.js",
            "src/assets/js/Swipe-Slider-7-script.min.js",
            "src/assets/bootstrap/js/bootstrap.min.js",
        ];

        const loadScript = (src) => {
            return new Promise((resolve, reject) => {
                const script = document.createElement("script");
                script.src = src;
                script.async = true;
                script.onload = resolve;
                script.onerror = reject;
                document.body.appendChild(script);
            });
        };

        (async () => {
            try {
                for (const script of scripts) {
                    await loadScript(script); // Carga secuencial
                }
            } catch (err) {
                console.error("Error al cargar scripts:", err);
            }
        })();

        // Limpieza al desmontar el componente
        return () => {
            scripts.forEach((script) => {
                const scriptElement = document.querySelector(`script[src="${script}"]`);
                if (scriptElement) document.body.removeChild(scriptElement);
            });
        };
    }, []);

    return (
        <div className="simple-slider">
            <div className="swiper-container">
                <div className="swiper-wrapper">
                    {/* Slides */}
                    <div className="swiper-slide slide-1">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-6 text-center text-md-start d-flex justify-content-center align-items-center">
                                    <div className="slide-content">
                                        <h1 className="title">Descubre la magia de hornear</h1>
                                        <p className="description">
                                            Recetas fáciles y deliciosas que harán que tu cocina se llene de sabor y dulzura
                                        </p>
                                        <a className="btn btn-primary" href="#">
                                            Explorar recetas
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide slide-2">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-6 text-center text-md-start d-flex justify-content-center align-items-center">
                                    <div className="slide-content">
                                        <h1 className="title">Transforma tu cocina con SazónBox</h1>
                                        <p className="description">
                                            Ahorra tiempo y disfruta cocinando con nuestros kits, incluye lo que necesitas para crear recetas deliciosas.
                                        </p>
                                        <a className="btn btn-primary" href="#">
                                            Comprar Kit
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="swiper-slide slide-3">
                        <div className="container">
                            <div className="row">
                                <div className="col text-center d-flex justify-content-center align-items-center">
                                    <div className="slide-content">
                                        <h1 className="title">Nutrición en cada receta</h1>
                                        <p className="description">
                                            Inspírate con recetas saludables que combinan sabor y beneficios nutritivos, perfectas para dietas balanceadas.
                                        </p>
                                        <a className="btn btn-primary" href="#">
                                            Descubrir Dietas especiales
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="swiper-pagination"></div>
                <div className="swiper-button-prev"></div>
                <div className="swiper-button-next"></div>
            </div>
        </div>
    );
};

export default SimpleSlider;
