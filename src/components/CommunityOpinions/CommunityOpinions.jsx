import React from 'react';

import './CommunityOpinions.css';

const CommunityOpinions = () => {
    return (
        <div className="community-opinions">
            <div className="container">
                <h2>Opiniones de la comunidad</h2>
                <p>Nuestros usuarios comparten sus comentarios a través del foro de nuestra comunidad.</p>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col">
                        <img
                            className="image"
                            src="src/assets/img/kaboompics_dried-fruits-on-a-marble-table-14712.jpg?h=7ce2d954ecf1d6494f9d73fe03822696"
                            alt="Dried fruits on a table"
                        />
                    </div>
                    {/* Opiniones de usuario */}
                </div>
            </div>
        </div>
    );
};

export default CommunityOpinions;
