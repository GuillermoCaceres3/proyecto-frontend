import React from 'react';

import './ProductCard.css'

const ProductCard = ({ title, description, imageSrc }) => {
    return (
        <div className="col">
            <div className="card card-structure">
                <img className="card-img-top w-100 d-block fit-cover" style={{ height: '200px' }} src={imageSrc} alt={title} />
                <div className="card-body p-4" style={{ background: 'var(--bs-light-bg-subtle)' }}>
                    <p className="text-primary card-text mb-0"><span style={{ color: 'rgb(72, 4, 2)' }}>Kit de ingredientes</span></p>
                    <h4 className="card-title ti-card">{title}</h4>
                    <p className="card-text text-card" style={{ color: 'rgb(63, 48, 43)' }}>
                        {description}
                    </p>
                    <div className="button-group">
                        <button className="btn btn-primary cart-btn" type="button">
                            Añadir al carrito&nbsp;&nbsp;
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 16 16" className="bi bi-cart-fill">
                                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"></path>
                            </svg>
                        </button>
                        <button className="btn btn-primary kit-btn" type="button">
                            Descubrir kit&nbsp;&nbsp;
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none">
                                <path d="M15.0378 6.34317L13.6269 7.76069L16.8972 11.0157L3.29211 11.0293L3.29413 13.0293L16.8619 13.0157L13.6467 16.2459L15.0643 17.6568L20.7079 11.9868L15.0378 6.34317Z" fill="currentColor"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
