import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import "../../assets/bootstrap/css/bootstrap.min.css";
import './SearchBar.css';

const GalleryCenteredGrid = () => {

    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleChange = (event) => {
        setSearchTerm(event.target.value);
      };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (searchTerm) {
          navigate(`/recetas/${searchTerm}`); 
        }
    };
    
    return(
        <div className="search-gallery-centered-grid" style={{ paddingTop: "2rem" }}>
        <div className="container d-flex flex-column align-items-center py-4 py-xl-5 container-index">
            <div className="row">
                <div className="text-center mx-auto">
                    <h2 className="search-title">Encuentra tus recetas favoritas</h2>
                    <p className="search-description">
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
                                    <form className="search-form" onSubmit={handleSubmit}>
                                        <i className="fas fa-search"></i>
                                        <input
                                            className="form-control"
                                            type="search"
                                            placeholder="Busca por recetas o ingredientes"
                                            name="searchbar"
                                            value={searchTerm}
                                            onChange={handleChange}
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
}

export default GalleryCenteredGrid;
