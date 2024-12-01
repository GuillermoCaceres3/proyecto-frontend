import React, { useEffect, useState } from "react";
import { fetchAllPosts } from "../../services/foroService.js";
import "./PostList.css";

const PostList = () => {

  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null); 

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const postsData = await fetchAllPosts();
        setPosts(postsData);
      } catch (error) {
        console.error("Error al cargar los posts:", error);
      }
    };

    loadPosts();
  }, []);

  const handleResponseClick = (post) => {
    setSelectedPost(post); 
  };

  const handlePostCreated = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]); 
  };

  

  return (
  <div className="post-list">
  
  {posts.filter(post => post.author).map((post) => (
    <div key={post._id} className="card my-3">
      <div className="card-body commen-card">
        <img
          src={post.author.photo}
          className="user-avatar"
        />
        <h6 className="text-muted card-subtitle mb-2">{post.author.username}</h6>
        <h4 className="card-title">{post.title}</h4>
        <p className="card-text">{post.content}</p>
        <a
          className="card-link responder-link"
          href="#"
          data-bs-toggle="modal"
          data-bs-target="#responseModal"
          onClick={() => handleResponseClick(post)}
        >
          Responder
        </a>
      </div>
    </div>
  ))}
 

      <div
        id="responseModal"
        className="modal fade"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="responseModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 id="responseModalLabel" className="modal-title">
                {selectedPost
                  ? `Responder a ${selectedPost.author.username}`
                  : "Responder"}
              </h5>
              <button
                className="btn-close"
                aria-label="Close"
                data-bs-dismiss="modal"
                type="button"
              />
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label className="form-label" htmlFor="response-title">
                    Título
                  </label>
                  <input
                    id="response-title"
                    className="form-control"
                    type="text"
                    placeholder="Ingresa un título para tu respuesta"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="response-comment">
                    Comentario
                  </label>
                  <textarea
                    id="response-comment"
                    className="form-control"
                    placeholder="Escribe tu respuesta"
                    rows={3}
                  />
                </div>
                <button className="btn btn-primary" type="submit">
                  Enviar
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostList;