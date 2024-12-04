import React from "react";
import './Cultura.css'
import CulturaCard from "../../components/CulturaCard/CulturaCard";
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer";
import CulturaPopular from "../../components/CulturaPopular/CulturaPopular";
import LoggedHeader from "../../components/Logged-Header/loggedHeader";
import { AuthContext } from "../../routes/AuthContext";
import { useContext } from "react";

function Cultura() {

    const { token, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div>Loading...</div>;
    }



    return (
        <>
      {token ? <LoggedHeader /> : <Header />}     
            <CulturaCard />
            <div className="container cult">
                <h2 className="text-center mb-4 t-popular">Recetas Populares</h2>
                <p className="text-center p-cultura">Descubre algunas de las recetas más queridas y probadas por nuestros usuarios.</p>
                <CulturaPopular />
                <div className="premium-section">
                    <h2 className="t-premium">Recetas Exclusivas Solo para Miembros Premium</h2>
                    <p className="p-premium">Accede a más de 500 recetas, tutoriales exclusivos y descuentos especiales. ¡Haz crecer tus habilidades culinarias!</p>
                    <a className="btn-premium" href="suscripcion.html">¡Suscríbete Ahora!</a>
                </div>
            </div>
            
            <Footer />
        </>
    );
}
export default Cultura;