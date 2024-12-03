import React from "react";
import './PyR.css';

const PyR = () => {
    return (
        <>
            <details className="faq-item">
                <summary>¿Qué contienen los kits?</summary>
                <p>
                    Nuestros kits incluyen ingredientes frescos y cuidadosamente seleccionados para que puedas cocinar con facilidad. Cada kit contiene al menos dos porciones de cada ingrediente, y las cantidades exactas se especifican al momento de la compra.
                </p>
            </details>
            <details className="faq-item">
                <summary>¿Cuál es la cobertura y cuáles son los tiempos de entrega?</summary>
                <p>
                    Actualmente, ofrecemos entrega en la mayoría de las áreas urbanas de El Salvador. Los tiempos de entrega varían según tu ubicación, pero generalmente los pedidos se entregan dentro de 24 a 48 horas. Consulta la disponibilidad y horarios de entrega específicos al momento de realizar tu compra.
                </p>
            </details>
            <details className="faq-item">
                <summary>¿Cuáles son las formas de pago disponibles?</summary>
                <p>
                    Aceptamos varias formas de pago para tu comodidad, incluyendo tarjetas de crédito y débito, transferencias bancarias, pagos en línea completamente seguros. Al finalizar la compra, podrás seleccionar la opción de pago propuesta.
                </p>
            </details>
            <details className="faq-item">
                <summary>¿Cuáles son los beneficios de comprar nuestros kits?</summary>
                <p>
                    Con nuestros kits, ahorras tiempo en la selección de ingredientes y evitas desperdicios, ya que incluimos las cantidades que pueden ser necesarias en tu cocina. Además, nuestros kits te permiten experimentar nuevas recetas y disfrutar de ingredientes de alta calidad.
                </p>
            </details>
        </>
    );
};

export default PyR;
