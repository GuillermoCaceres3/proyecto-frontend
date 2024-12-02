import React from 'react';

import "../../assets/bootstrap/css/bootstrap.min.css";
import './SubmitRecipe.css';

import Header from '../../components/Header/Header'
import RecipeForm from '../../components/RecipeForm/RecipeForm';
import Footer from '../../components/Footer/Footer'

const SubmitRecipe = () => {
    return (
        <div>
            <Header />
            <div style={{ height: "8rem" }}></div>
            <RecipeForm />
            <Footer />
        </div>
    );
};

export default SubmitRecipe;
