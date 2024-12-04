import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../components/Header/Header.jsx";
import "./UserProfile.css";

const UserProfile = () => {
    const [user, setUser] = useState(null);
    const [myRecipes, setMyRecipes] = useState([]);
    const [showAllRecipes, setShowAllRecipes] = useState(false);
    const [showFavorites, setShowFavorites] = useState(false);
    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token"); 
                const userData = await axios.get("http://localhost:3000/api/users/me", {
                    headers: { Authorization: `Bearer ${token}` },
                  });
                  console.log("User data: ", userData.data); // Verifica si los datos están llegando correctamente
                setUser(userData.data);

                const myRecipesData = await axios.get("http://localhost:3000/api/recipes/my-recipes",{
                    headers: { Authorization: `Bearer ${token}` },
                });
                setMyRecipes(myRecipesData.data);

                const recipesData = await axios.get("http://localhost:3000/api/recipes",{
                    headers: { Authorization: `Bearer ${token}` },
                });
                setRecipes(recipesData.data);


            } catch (error) {
                console.error("Error fetching data: ", error);
            }
        };

        fetchData();
    }, []);

    const handleDeleteRecipe = async (recipeId) => {
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:3000/api/recipes/${recipeId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
    
            setMyRecipes(prevRecipes => prevRecipes.filter(recipe => recipe._id !== recipeId));
            setRecipes(prevRecipes => prevRecipes.filter(recipe => recipe._id !== recipeId));
            
            setUser(prevUser => ({
                ...prevUser,
                favoriteRecipes: prevUser.favoriteRecipes.filter(id => id !== recipeId),
            }));
    
            alert("Receta eliminada con éxito");
        } catch (error) {
            console.error("Error deleting recipe: ", error);
            alert("Hubo un error al eliminar la receta");
        }
    };
    

    if (!user) {
        return <div>No user data found!</div>;  
    }

    const handleRemoveFromFavorites = async (recipeId) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                alert("No estás autenticado.");
                return;
            }
    
            const response = await axios.delete(
                "http://localhost:3000/api/users/favorites", 
                {
                    headers: { Authorization: `Bearer ${token}` },
                    data: { recipeId }, 
                }
            );
    
            setUser(prevUser => ({
                ...prevUser,
                favoriteRecipes: prevUser.favoriteRecipes.filter(id => id !== recipeId),
            }));
    
            alert("Receta eliminada de tus favoritos");
        } catch (error) {
            console.error("Error removing from favorites: ", error);
            alert("Hubo un error al eliminar la receta de favoritos");
        }
    };
    

    
    
    
    const favoriteRecipes = user.favoriteRecipes
    .map((recipeId) => recipes.find((recipe) => recipe._id.toString() === recipeId.toString()))
    .filter((recipe) => recipe !== undefined);



    const toggleRecipes = () => {
        setShowAllRecipes((prevState) => !prevState);
    }; const visibleRecipes = showAllRecipes ? recipes : recipes.slice(0, 2);
    const toggleFavorites = () => {
        setShowFavorites((prevState) => !prevState);
    };



    return (
<>
    <div className="container">
        <div className="main-body">
            <nav className="main-breadcrumb" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                        <a href="logged-index.html" className="text-decoration-none" style={{ color: "rgb(72, 41, 23)" }}>
                            <span>Inicio</span>
                        </a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page" style={{ color: "rgb(72, 41, 23)" }}>
                        <span>Perfil de usuario</span>
                    </li>
                </ol>
            </nav>
            <div className="row gutters-sm">
                <div className="col-md-4 mb-3">
                    <div className="profile-card card">
                        <div className="card-body text-center">
                            <img
                                src={user.photo}
                                alt="Profile"
                                className="rounded-circle profile-img mb-3"
                            />
                            <div className="mt-3">
                                <h4 className="profile-name">{user.username}</h4>
                                <p className="profile-email">{user.email}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-8">
    <div className="card mb-3">
        <div className="card-body">
            <div className="row user-a">
                <div className="col-sm-3 title">Username:</div>
                <div className="profile-description">{user.username}</div>
            </div>
            <hr />
            <div className="row">
                <div className="col-sm-3 title">Email:</div>
                <div className="profile-description">{user.email}</div>
            </div>
            <hr />
            <div className="row">
                <div className="col-sm-3 title">Tipo de plan:</div>,
                <div className="profile-description">{user.userType}</div>
            </div>
        </div>
    </div>
</div>

                <div className="d-flex justify-content-center mt-4">
                    <button
                        className=" btn-profile-ucard mx-2"
                    >
                        Guardar
                    </button>
                    <button
                        className=" btn-profile-ucard mx-2"
                    >
                        Editar
                    </button>
                </div>
            </div>

            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-10">
                        <div className="card mt-3">
                            <h2 className="text-center title-r">Tus recetas</h2>
                            <div className="card-body">
                                <div className="text-center mb-3">
                                    {myRecipes.length > 0 && (
                                        <button className="btn btn-profile" onClick={toggleRecipes}>
                                            {showAllRecipes ? "Cerrar vista" : "Ver recetas creadas"}
                                        </button>
                                    )}
                                </div>
                                {showAllRecipes && (
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Nombre</th>
                                                <th>Autor</th>
                                                <th>Acción</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {myRecipes.map((myRecipe) => (
                                                <tr key={myRecipe.id}>
                                                    <td className="recipe-td">{myRecipe.title}</td>
                                                    <td className="recipe-td">{myRecipe.author.username}</td>
                                                    
                                                    <td className="recipe-td accion">
                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            title="Eliminar receta"
                                                            onClick={() => handleDeleteRecipe(myRecipe._id)}
                                                        >
                                                            <i className="far fa-trash-alt"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row justify-content-center mt-5">
                    <div className="col-md-10">
                        <div className="card">
                            <h2 className="text-center title-r">Recetas favoritas</h2>
                            <div className="card-body">
                                <div className="text-center mb-3">
                                    {favoriteRecipes.length > 0 && (
                                        <button className="btn btn-profile" onClick={toggleFavorites}>
                                            {showFavorites ? "Cerrar vista" : "Ver recetas favoritas"}
                                        </button>
                                    )}
                                </div>
                                {showFavorites && (
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Nombre</th>
                                                <th>Autor</th>
                                                <th>Acción</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {favoriteRecipes
                                            .filter((recipe) => recipe.author && recipe.author.username)
                                            .map((recipe) => (
                                                <tr key={recipe._id}>
                                                    <td className="recipe-td">{recipe.title}</td>
                                                    <td className="recipe-td">{recipe.author.username}</td>
                                                    <td className="recipe-td accion">
                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            title="Eliminar receta"
                                                            onClick={() => handleRemoveFromFavorites(recipe._id)}
                                                        >
                                                            <i className="far fa-trash-alt"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</>

);
};

export default UserProfile;
