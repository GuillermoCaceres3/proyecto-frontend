import React from 'react';

import "../../assets/bootstrap/css/bootstrap.min.css";
import './SubmitRecipe.css';

import Header from '../../components/Header/Header'
import RecipeForm from '../../components/RecipeForm/RecipeForm';
import Footer from '../../components/Footer/Footer'
import LoggedHeader from "../../components/Logged-Header/loggedHeader";
import { AuthContext } from "../../routes/AuthContext";
import { useContext } from "react";

function SubmitRecipe() {

    const { token, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div>Loading...</div>;
    }
    return (
        <>
        <div>
        {token ? <LoggedHeader /> : <Header />}     
        <div style={{ height: "8rem" }}></div>
            <RecipeForm />
            <Footer />
        </div>
        </>
    );
};

export default SubmitRecipe;
