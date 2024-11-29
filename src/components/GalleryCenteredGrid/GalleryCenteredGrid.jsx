import React from 'react';

import "../../assets/bootstrap/css/bootstrap.min.css";
import './GalleryCenteredGrid.css';

const GalleryCenteredGrid = () => (
    <div className="gallery-centered-grid">
        <div className="container d-flex flex-column align-items-center py-4 py-xl-5">
            <div className="row mb-5">
                <div className="col-md-8 col-lg-6 col-xl-6 col-xxl-8 offset-xl-4 text-center mx-auto">
                    <h2 className="title">Encuentra tus recetas favoritas</h2>
                    <p className="description">
                        Sazónbox será tu sitio preferido, encuentra desde las recetas más fáciles hasta las más elaboradas en un solo lugar.
                    </p>
                </div>
            </div>
            <div className="row gy-4 w-100">
                <div className="col">
                    <div className="row">
                        <div className="col-md-10 col-xxl-10 offset-md-1">
                            <div className="card">
                                <div className="card-body">
                                    <form className="search-form">
                                        <i className="fas fa-search"></i>
                                        <input
                                            className="form-control"
                                            type="search"
                                            placeholder="Busca por recetas o ingredientes"
                                            name="searchbar"
                                        />
                                        <button className="btn btn-success" type="submit">
                                            Buscar
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default GalleryCenteredGrid;
