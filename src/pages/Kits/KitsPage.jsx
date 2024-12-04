import React from 'react';
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer';
import './KitsPage.css';
import '../../assets/bootstrap/css/bootstrap.min.css'
import KitBanner from '../../components/KitBanner/KitBanner';
import InfoBar from '../../components/InfoBar/InfoBar';
import KitsSteps from '../../components/KitsSteps/KitsSteps';
import KitsProducts from '../../components/KitsProducts/KitsProducts';
import PyR from '../../components/PyR/PyR';
import StatsSection from '../../components/StatsSection/StatsSection'
import LoggedHeader from "../../components/Logged-Header/loggedHeader";
import { AuthContext } from "../../routes/AuthContext";
import { useContext } from "react";

function KitsPage() {
    const { token, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div>Loading...</div>;
    }

    return (
        <>
      {token ? <LoggedHeader /> : <Header />}     
            <InfoBar />
            <KitBanner />
            <div className="container py-4 py-xl-5">
                <div className="row mb-5">
                    <div className="col-md-8 col-xl-6 col-xxl-7 text-center mx-auto">
                        <h2 className="kit-funcion">¿Como funcionan?</h2>
                        <p className="w-lg-50 kit-parr">Nuestros kits de ingredientes están pensados para simplificar la preparación de tus recetas favoritas. Cada kit incluye productos frescos y de calidad, organizados según tus necesidades culinarias. ¡Descubre el kit ideal para tu cocina con SazónBox!</p>
                    </div>
                </div>
                <KitsSteps />
            </div>
            <div id="kits-ingredientes" className="container py-4 py-xl-5">
                <div className="row mb-4">
                    <div className="col-md-8 col-xl-6 text-center mx-auto">
                        <h2 className='kit-ingredientes-t'>Nuestros Kits de ingredientes</h2>
                        <p className='kit-ingredientes-p'>Encuentra la mejor opción para tu cocina</p>
                    </div>
                </div>
                <KitsProducts />
            </div>
            <div className='container pyr-c'>
                <h3 className="faq-title">Preguntas frecuentes</h3>
                <PyR />
            </div>
            <StatsSection />
            <Footer />
        </>
    )

}
export default KitsPage;
