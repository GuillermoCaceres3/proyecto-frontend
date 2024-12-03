import React from "react";
import "./KitsSteps.css";
const KitsSteps = () => {
    return(
    <>
        <div className="row gy-4 row-cols-1 row-cols-md-2 row-cols-xl-3 row-pasos">
            <div className="col">
                <div className="p-4 pasos">
                    <p className="pasos-des">Paso 1</p>
                    <div className="pasos-kits">
                            <i className="fa-solid fa-cart-shopping"></i>
                        <h4 className="pasos-title">Selecciona tu kit favorito entre nuestras opciones</h4>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="p-4 pasos">
                    <p className="pasos-des">Paso 2</p>
                    <div className="pasos-kits">
                        <i className="fa-solid fa-location-dot"></i>
                        <h4 className="pasos-title">Añade tu dirección de entrega y cancela el kit seleccionado</h4>
                    </div>
                </div>
            </div>
            <div className="col">
                <div className="p-4 pasos">
                    <p className="pasos-des">Paso 3</p>
                    <div className="pasos-kits">
                        <i className="fa-solid fa-house-circle-check"></i>
                        <h4 className="pasos-title">Recibe tu kit solicitado hasta la puerta de tu casa y disfruta</h4>
                    </div>
                </div>
            </div>
        </div>
    </>
    )
}
export default KitsSteps;