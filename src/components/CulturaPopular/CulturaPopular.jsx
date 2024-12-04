import React from "react";
import "./CulturaPopular.css"

const CulturaPopular = () => {
    return (
        <>
            <div className="row g-4 card-container-c">
                <div className="col-md-6 col-lg-4 ">
                    <div className="card h-100 card-p-c">
                        <img className="card-img-top w-100 d-block card-img-p" src="src/assets/img/receta_popular_1.jpg" alt="Receta 1" />
                        <div className="card-body">
                            <h5 className="card-title-cultura-p">Paella Valenciana</h5>
                            <p className="card-text-cultura-p">Un clásico español lleno de sabor, perfecto para compartir.</p>
                            <a className="btn btn-cultura" role="button" href="receta1.html">Ver Receta</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="card h-100 card-p-c">
                        <img className="card-img-top w-100 d-block card-img-p" src="src/assets/img/receta_popular_2.jpg" alt="Receta 2" />
                        <div className="card-body">
                            <h5 className="card-title-cultura-p">Sushi Tradicional</h5>
                            <p className="card-text-cultura-p">Sumérgete en la cultura japonesa con este delicioso y artístico plato.</p>
                            <a className="btn btn-cultura" role="button" href="receta2.html">Ver Receta</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="card h-100 card-p-c">
                        <img className="card-img-top w-100 d-block card-img-p" src="src/assets/img/receta_popular_3.jpg" alt="Receta 3" />
                        <div className="card-body">
                            <h5 className="card-title-cultura-p">Tacos al Pastor</h5>
                            <p className="card-text-cultura-p">Un favorito mexicano, lleno de sabor y tradición en cada bocado.</p>
                            <a className="btn btn-cultura" role="button" href="receta3.html">Ver Receta</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default CulturaPopular;