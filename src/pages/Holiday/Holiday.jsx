import React from 'react';

import "../../assets/bootstrap/css/bootstrap.min.css";
import '../../assets/css/holiday.css'
import './Holiday.css';

import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import LoggedHeader from '../../components/Logged-Header/loggedHeader';
import {AuthContext} from '../../routes/AuthContext';
import { useContext } from 'react';

function Holiday(){

    const { token, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div>Loading...</div>;
    }
    return (
        <>
        <div className='contain-holi'>
            {token ? <LoggedHeader /> : <Header />}            
            <div style={{ height: "8rem" }}></div>
            <div className="container holiday-main-container">
                <header className="text-center text-white holiday-header py-5">
                    <h1 className="display-4 fw-bold holiday-title">🎄 Recetas Navideñas</h1>
                    <p className="lead holiday-subtitle" style={{ color: "var(--bs-body-bg)" }}>
                        Comparte la magia de la Navidad con estas deliciosas recetas.
                    </p>
                    <a className="btn holiday-btn" role="button" href="#holiday-recipes">
                        Descubre más
                    </a>
                </header>
                <section id="holiday-recipes" className="holiday-recipes py-5">
                    <div className="row">
                        {[
                            {
                                img: "src/assets/img/ponche-navideno.jpg",
                                title: "Ponche Navideño",
                                text: "Una bebida caliente tradicional llena de frutas y sabores festivos.",
                            },
                            {
                                img: "src/assets/img/galletas-jengibre.jpg",
                                title: "Galletas de Jengibre",
                                text: "Las clásicas galletas navideñas con un toque especial de especias.",
                            },
                            {
                                img: "src/assets/img/pavo-navideno.jpg",
                                title: "Pavo Navideño",
                                text: "El plato principal por excelencia, jugoso y lleno de sabor.",
                            },
                            {
                                img: "src/assets/img/ensalada-manzana.jpg",
                                title: "Ensalada de Manzana",
                                text: "Un acompañamiento dulce y refrescante para la cena navideña.",
                            },
                            {
                                img: "src/assets/img/bunuelos-navidenos.jpg",
                                title: "Buñuelos Navideños",
                                text: "Crujientes y dulces, perfectos para compartir con la familia.",
                            },
                            {
                                img: "src/assets/img/rollo-canela.jpg",
                                title: "Rollo de Canela",
                                text: "Un postre irresistible con un toque de canela y glaseado dulce.",
                            },
                        ].map((recipe, index) => (
                            <div key={index} className="col-md-6 col-lg-4 mb-4">
                                <div className="card shadow-sm holiday-card h-100">
                                    <img
                                        className="card-img-top w-100 d-block card-img-top holiday-card-img"
                                        src={recipe.img}
                                        alt={recipe.title}
                                    />
                                    <div className="card-body">
                                        <h5 className="holiday-card-title">{recipe.title}</h5>
                                        <p className="holiday-card-text">{recipe.text}</p>
                                        <a className="btn holiday-card-btn" role="button" href="#">
                                            Ver receta
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            <Footer />
        </div>
        </>

    );
};

export default Holiday;
