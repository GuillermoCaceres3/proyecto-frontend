import React from "react";
import './Popular.css';
import Header from "../../components/Header/Header";
import InfoBar from "../../components/InfoBar/InfoBar";
import Footer from "../../components/Footer/Footer";
import PopularRecipe from "../../components/PopularRecipe/PopularRecipe";
import LoggedHeader from "../../components/Logged-Header/loggedHeader";
import { AuthContext } from "../../routes/AuthContext";
import { useContext } from "react";

function Popular() {


    const { token, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div>Loading...</div>;
    }

    return (
        <>
      {token ? <LoggedHeader /> : <Header />}     
            <InfoBar />
            <div className="popular-section">
                <div className="popular-container">
                    <img
                        className="popular-image"
                        src="src/assets/img/Sin título (Sitio web).png"
                        alt="Populares"
                    />
                    <div className="popular-overlay">
                        <h1 className="popular-title">Populares</h1>
                    </div>
                </div>
            </div>
            <section className="photo-gallery py-4">
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-md-8 col-xl-6 col-xxl-7 text-center mx-auto">
                            <h2 className="popular-recipe-t"><span>¡Descubre las Favoritas del Momento!</span></h2>
                            <p class="w-lg-50 pr-p"><span>Estas son las recetas que están conquistando las cocinas de todos. Desde delicias saladas hasta postres irresistibles, ¡inspírate con las tendencias culinarias más populares y anímate a prepararlas en casa!</span></p>
                        </div>
                    </div>
                    <PopularRecipe />
                </div>
            </section>
                <div className="container py-4 div-op">
                    <div className="row mb-5 op-p">
                        <div className="col-md-8 col-xl-6 text-center mx-auto">
                            <h2 className="community-title">Opiniones de la comunidad</h2>
                        </div>
                    </div>
                    <div className="row gy-4 row-cols-1 row-cols-md-2 row-cols-xl-3 op-c">
                        <div className="col">
                            <div className="d-flex">
                                <i className="bi bi-people-fill bs-icon-sm bs-icon-rounded bs-icon-primary flex-shrink-0 justify-content-center align-items-center d-inline-block mb-3"></i>
                                <div className="px-3">
                                    <h4>Usuario</h4>
                                    <p className="opinion-p">Excelente plataforma, gracias a la sección de populares descubrí mi nueva receta favorita.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex">
                                <i className="bi bi-people-fill bs-icon-sm bs-icon-rounded bs-icon-primary flex-shrink-0 justify-content-center align-items-center d-inline-block mb-3"></i>
                                <div className="px-3">
                                    <h4>Usuario</h4>
                                    <p className="opinion-p">Descubrí en las recetas populares una receta muy buena, que no dejé de recomendar a toda mi familia.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex">
                                <i className="bi bi-people-fill bs-icon-sm bs-icon-rounded bs-icon-primary flex-shrink-0 justify-content-center align-items-center d-inline-block mb-3"></i>
                                <div className="px-3">
                                    <h4>Usuario</h4>
                                    <p className="opinion-p">Estaba aprendiendo a realizar una receta popular, no lo había logrado hasta que seguí la de esta página. ¡Recomendado!</p>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
            <Footer />
        </>
    );
};

export default Popular;
