import React from 'react';

import './PricingSection.css';
import AutoSubscription from '../AutoSubscription/AutoSubscription';

const PricingSection = () => {
    return (
        <section className="price-plan-area" id="pricing">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-8 col-lg-6 col-xxl-8 text-center section-heading">
                        <h3 className="section-title">
                            <strong>Recetas que te inspirarán cada día</strong>
                        </h3>
                        <p className="section-description">
                            SazónBox es un sitio fresco, inspirador y hecho para los amantes de la cocina. Descubre recetas, explora nuestros kits y recibe inspiración en cada suscripción.
                        </p>
                        <div className="line"></div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    {/* Plan Gratis */}
                    <div className="col-12 col-sm-8 col-md-6 col-lg-4">
                        <div className="single-price-plan">
                            <div className="title">
                                <h3>Gratis</h3>
                                <p>Inicia con prueba gratis</p>
                                <div className="line"></div>
                            </div>
                            <div className="price">
                                <h4>$0</h4>
                            </div>
                            <div className="features">
                                <p>- Acceso a recetas</p>
                                <p>- Foro de la comunidad</p>
                                <p>- Adquirir kits de ingredientes</p>
                                <p>- Acceso a cultura</p>
                                <p>- Recetas de dietas especiales</p>
                            </div>
                        </div>
                    </div>
                    {/* Plan Premium */}
                    <div className="col-12 col-sm-8 col-md-6 col-lg-4">
                        <div className="single-price-plan active">
                            <div className="side-shape"></div>
                            <div className="title">
                                <h3>Premium</h3>
                                <p>Mejora tu experiencia culinaria</p>
                                <div className="line"></div>
                            </div>
                            <div className="price">
                                <h4>$1.99</h4>
                            </div>
                            <div className="features">
                                <p>- Duración: 2 meses</p>
                                <p>- Recetas exclusivas</p>
                                <p>- Descuentos en kits</p>
                                <p>- Videos tutoriales de recetas</p>
                            </div>
                            <div className="button">
                                <a className="btn btn-warning premium-btn" href="#">
                                    Empezar ahora
                                </a>
                            </div>
                            <AutoSubscription />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
