import React, { useState, useEffect } from "react";
import Header from "../../components/Header/Header.jsx";
import "./UserProfile.css"

const UserProfile = () => {
    const user = {
        name: "Juan Pérez",
        email: "juan@example.com",
        username: "juanperez",
        planType: "Premium",
        profilePicture: "https://via.placeholder.com/150", // URL de prueba
    };

    const recipes = [
        { id: 1, name: "Paella", author: "Juan Pérez" },
        { id: 2, name: "Tacos al pastor", author: "Juan Pérez" },
    ];

    const favoriteRecipes = [
        { id: 1, name: "Ensalada César", author: "Carlos López" },
        { id: 2, name: "Pizza Margherita", author: "María Gómez" },
    ];

    const [editMode, setEditMode] = useState(false);
    const [editedUser, setEditedUser] = useState(user);
    const [showAllRecipes, setShowAllRecipes] = useState(false);
    const [showFavorites, setShowFavorites] = useState(false);


    const handleEdit = () => setEditMode(true);
    const handleSave = () => setEditMode(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedUser((prev) => ({ ...prev, [name]: value }));
    };

    const handleDelete = (id) => {
        const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
        setRecipes(updatedRecipes);
        alert("Receta eliminada correctamente");
    };


    const toggleRecipes = () => {
        setShowAllRecipes((prevState) => !prevState);
    }; const visibleRecipes = showAllRecipes ? recipes : recipes.slice(0, 2);
    const toggleFavorites = () => {
        setShowFavorites((prevState) => !prevState);
    };

    return (
        <>
            <Header />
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
                            <div className="profile-card">
                                <div className="-body text-center">
                                    <img
                                        src={editedUser.profilePicture}
                                        alt="Profile"
                                        className="rounded-circle"
                                    />
                                    <div className="mt-3">
                                        <h4 className="profile-name mt-3">
                                            {editMode ? (
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={editedUser.name}
                                                    onChange={handleChange}
                                                    className="form-control text-center"
                                                />
                                            ) : (
                                                editedUser.name
                                            )}
                                        </h4>
                                        <p className="profile-email">{user.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-8">
                            <div className="mb-3 profile-ucard">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-sm-3 title">Nombre:</div>
                                        <div className="col-sm-9">
                                            {editMode ? (
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={editedUser.name}
                                                    onChange={handleChange}
                                                    className="form-control"
                                                />
                                            ) : (
                                                <span className="description">{user.name}</span>
                                            )}
                                        </div>
                                    </div>
                                    <hr></hr>
                                    <div className="row">
                                        <div className="col-sm-3 title">Username:</div>
                                        <div className="col-sm-9 ">
                                            {editMode ? (
                                                <input
                                                    type="text"
                                                    name="username"
                                                    value={editedUser.username}
                                                    onChange={handleChange}
                                                    className="form-control"
                                                />
                                            ) : (
                                                <span className="description">{user.username}</span>
                                            )}
                                        </div>
                                    </div>
                                    <hr></hr>
                                    <div className="row">
                                        <div className="col-sm-3 title">Email:</div>
                                        <div className="col-sm-9">
                                            <span className="description">{user.email}</span>
                                        </div>
                                    </div>
                                    <hr></hr>
                                    <div className="row">
                                        <div className="col-sm-3 title">Tipo de plan:</div>
                                        <div className="col-sm-9">
                                            <span className="description">{user.planType}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex justify-content-center mt-4">
                                {editMode ? (
                                    <button
                                        className=" btn-profile-ucard mx-2"
                                        onClick={handleSave}
                                    >
                                        Guardar
                                    </button>
                                ) : (
                                    <button
                                        className=" btn-profile-ucard mx-2"
                                        onClick={handleEdit}
                                    >
                                        Editar
                                    </button>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="mat-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10">
                            <div className="card mt-5">
                                <h2 className="text-center title-r">Tus recetas</h2>
                                <div className="card-body">
                                    <div className="text-center mb-3">
                                        {recipes.length > 0 && (
                                            <button className="btn-profile" onClick={toggleRecipes}>
                                                {showAllRecipes ? "Cerrar vista" : "Ver recetas creadas"}
                                            </button>
                                        )}
                                    </div>
                                    {showAllRecipes && (
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Nombre</th>
                                                    <th>Autor</th>
                                                    <th>Acción</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {recipes.map((recipe) => (
                                                    <tr key={recipe.id}>
                                                        <td className="recipe-td">{recipe.name}</td>
                                                        <td className="recipe-td">{recipe.author}</td>
                                                        <td className="recipe-td accion">
                                                            <button
                                                                className="btn btn-delete"
                                                                onClick={() => handleDelete(recipe.id)}
                                                                title="Eliminar receta"
                                                            >
                                                                <i class="far fa-trash-alt"></i>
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
                                            <button className="btn-profile" onClick={toggleFavorites}>
                                                {showFavorites ? "Cerrar vista" : "Ver recetas favoritas"}
                                            </button>
                                        )}
                                    </div>
                                    {showFavorites && (
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Nombre</th>
                                                    <th>Autor</th>
                                                    <th>Acción</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {favoriteRecipes.map((recipe) => (
                                                    <tr key={recipe.id}>
                                                        <td className="recipe-td">{recipe.name}</td>
                                                        <td className="recipe-td">{recipe.author}</td>
                                                        <td className="recipe-td accion">
                                                            <button
                                                                className="btn btn-delete"
                                                                onClick={() => handleDelete(recipe.id)}
                                                                title="Eliminar receta"
                                                            >
                                                                <i class="far fa-trash-alt"></i>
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
        </>
    );
};


export default UserProfile;
