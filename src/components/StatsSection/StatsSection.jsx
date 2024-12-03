import React from 'react';
import './StatsSection.css';

const StatsSection = () => {
    return (
        <div className="container py-4 py-xl-5">
            <div className="row gy-4 row-cols-2 row-cols-md-4">
                <div className="col">
                    <div className="text-center d-flex flex-column justify-content-center align-items-center py-3">
                        <div className='bs-icon-xl bs-icon-circle bs-icon-primary d-flex flex-shrink-0 justify-content-center align-items-center d-inline-block mb-2 bs-icon lg'>
                            <i className="bi bi-journal-text"></i>

                        </div>

                        <div className='px-3'>
                            <h2 className="fw-bold mb-0 stats-title">100+</h2>
                            <p className="mb-0 stats-desc">Recetas Inspiradoras</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="text-center d-flex flex-column justify-content-center align-items-center py-3">
                        <div className="bs-icon-xl bs-icon-circle bs-icon-primary d-flex flex-shrink-0 justify-content-center align-items-center d-inline-block mb-2 bs-icon lg">
                            <i className="bi bi-geo-alt"></i>
                        </div>

                        <div className="px-3">
                            <h2 className="fw-bold mb-0 stats-title">50+</h2>
                            <p className="mb-0 stats-desc">Zonas de cobertura</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="text-center d-flex flex-column justify-content-center align-items-center py-3">
                        <div className="bs-icon-xl bs-icon-circle bs-icon-primary d-flex flex-shrink-0 justify-content-center align-items-center d-inline-block mb-2 bs-icon lg">
                            <i className="bi bi-box-seam"></i>
                        </div>

                        <div className="px-3">
                            <h2 className="fw-bold mb-0 stats-title" >100+</h2>
                            <p className="mb-0 stats-desc">Kits entregados cada semana</p>
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="text-center d-flex flex-column justify-content-center align-items-center py-3">
                        <div className="bs-icon-xl bs-icon-circle bs-icon-primary d-flex flex-shrink-0 justify-content-center align-items-center d-inline-block mb-2 bs-icon lg">
                            <i className="bi bi-emoji-smile"></i>
                        </div>

                        <div className="px-3">
                            <h2 className="fw-bold mb-0 stats-title" >98%</h2>
                            <p className="mb-0 stats-desc">Clientes satisfechos</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsSection;
