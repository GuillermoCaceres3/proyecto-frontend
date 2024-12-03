import React from "react";

import "./CommunityFeedback.css";

const FeedbackCard = ({ user, feedback, link }) => (
  <div className="feedback-card">
    <div className="feedback-icon">
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 16 16" className="bi bi-people-fill">
        <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"></path>
      </svg>
    </div>
    <div>
      <h4 className="feedback-user">{user}</h4>
      <p className="feedback-text">{feedback}</p>
      <a href={link} className="feedback-link">
        Leer comentarios&nbsp;
        <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 16 16" className="bi bi-arrow-right">
          <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"></path>
        </svg>
      </a>
    </div>
  </div>
);

const CommunityFeedback = () => (
  <div className="community-feedback">
    <div className="container">
      <h2 className="community-title">Opiniones de la comunidad</h2>
      <p className="community-description">
        Nuestros usuarios comparten sus comentarios a través del foro de nuestra comunidad.
      </p>
    </div>
    <div className="container feedback-content">
      <div className="row">
        <div className="col image-container">
          <img
            className="community-image"
            src="src/assets/img/kaboompics_dried-fruits-on-a-marble-table-14712.jpg?h=7ce2d954ecf1d6494f9d73fe03822696"
            alt="Community Feedback"
          />
        </div>
        <div className="col feedback-list">
          <FeedbackCard
            user="Usuario"
            feedback="Esta receta me pareció increíble, muy sencilla de hacer y con ingredientes básicos de mi cocina"
            link="#"
          />
          <FeedbackCard
            user="Usuario"
            feedback="Increíble, hice esta receta en minutos, creo que nunca había sido tan fácil cocinar"
            link="#"
          />
          <FeedbackCard
            user="Usuario"
            feedback="Estoy totalmente satisfecha con la forma en la que están las instrucciones de cada receta, desde que descubrí esta página cocinar nunca había sido tan fácil."
            link="#"
          />
        </div>
      </div>
    </div>
  </div>
);

export default CommunityFeedback;
