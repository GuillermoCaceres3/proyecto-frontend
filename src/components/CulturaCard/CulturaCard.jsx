import React from "react";
import './CulturaCard.css'

const CulturaCard = () => {
    return (
        <>
            <div className="container cultura-container">
                <h1 className="cultura-title text-center mb-4">Explora las Recetas por Cultura</h1>
                <p className="parrafo-cultura text-center">Sumérgete en la riqueza culinaria de diversas culturas y descubre recetas auténticas.</p>
                <div className="row g-4 mt-4 cards-div">
                    <div className="col-md-6 col-lg-4">
                        <div className="card h-100">
                            <img className=" d-block card-img-top w-100 card-img" src="src/assets/img/india.jpg" />
                            <div className="card-body">
                                <h5 className="card-title-cultura">India</h5>
                                <p className="card-text-cultura">Explora las especias y sabores únicos que hacen de la comida india una explosión de gusto.</p>
                                <a className="btn btn-cultura" role="button" href="india.html">Ver Recetas</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <div className="card h-100">
                            <img className=" d-block card-img-top w-100 card-img" src="src/assets/img/salvador.jpg" />
                            <div className="card-body">
                                <h5 className="card-title-cultura">Salvadoreña</h5>
                                <p className="card-text-cultura">Descubre los platillos tradicionales de El Salvador, como las pupusas y los tamales.</p>
                                <a className="btn btn-cultura" role="button" href="salvador.html">Ver Recetas</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <div className="card h-100">
                            <img className="card-img w-100 d-block card-img-top" src="src/assets/img/japon.jpg" />
                            <div className="card-body">
                                <h5 className="card-title-cultura">Japonesa</h5>
                                <p className="card-text-cultura">Conoce los sabores delicados y precisos de la cocina japonesa, desde sushi hasta ramen.</p>
                                <a className="btn btn-cultura" role="button" href="japon.html">Ver Recetas</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <div className="card h-100">
                            <img className="w-100 d-block card-img-top card-img" src="src/assets/img/mexico.jpg" />
                            <div className="card-body">
                                <h5 className="card-title-cultura">Mexicana</h5>
                                <p className="card-text-cultura">Prueba las recetas mexicanas llenas de tradición y color, como los tacos y los chiles en nogada.</p>
                                <a className="btn btn-cultura" role="button" href="mexico.html">Ver Recetas</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <div className="card h-100"><img className=" w-100 d-block card-img-top card-img " src="src/assets/img/italia.jpg" />
                            <div className="card-body">
                                <h5 className="card-title-cultura">Italiana</h5>
                                <p className="card-text-cultura">Disfruta de la pasta, pizza y otros platillos clásicos que capturan la esencia italiana.</p>
                                <a className="btn btn-cultura" role="button" href="italia.html">Ver Recetas</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default CulturaCard;