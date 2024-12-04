import React, { useState,useContext } from "react";
import PostList from "../../components/PostList/PostList.jsx";
import NewPost from "../../components/NewPostForm/NewPost.jsx";
import "./Forum.css"
import Header from "../../components/Header/Header.jsx"
import LoggedHeader from "../../components/Logged-Header/loggedHeader.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import { AuthContext } from "../../routes/AuthContext.jsx";

function Foro() {
  const [posts, setPosts] = useState([]);

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [...prev, newPost]);
  };

  const { token, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {token ? <LoggedHeader /> : <Header />}     
       <div>
        <section>
          <div className="main-div">
            <div className="container h-100">
              <div className="row h-100">
                <div className="col-md-6 text-center text-md-start d-flex justify-content-center align-items-center">
                  <div className="content-div">
                    <h1 className="text-uppercase fw-bold main-heading">Sazónbox Foro</h1>
                    <p className="my-3 main-paragraph">
                      Conéctate con nuestra comunidad y descubre lo que otros opinan sobre nuestras recetas. ¡Comparte tus experiencias y encuentra inspiración!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="foro-container">
        <button
          className="btn btn-primary btn-floating"
          data-bs-toggle="modal"
          data-bs-target="#formModal"
        >
          +
        </button>
        <PostList />
        <div
          id="formModal"
          className="modal fade"
          role="dialog"
          tabIndex={-1}
          aria-labelledby="formModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 id="formModalLabel" className="modal-title">Nuevo Comentario</h5>
                <button className="btn-close" aria-label="Close" data-bs-dismiss="modal" type="button" />
              </div>
              <div className="modal-body">
                <NewPost onPostCreated={handlePostCreated} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Foro;
