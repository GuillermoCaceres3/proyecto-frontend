import React, { useState } from "react";
import { createPost } from "../../services/foroService.js";
import "./NewPost.css";

const NewPost= ({ onPostCreated }) => {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newPost = await createPost(title, content, "currentUser");
      onPostCreated(newPost); 
      setTitle("");
      setContent("");
      alert("Post creado con éxito");
    } catch (error) {
      alert("Error al crear el post");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="new-post-form">
      <div className="mb-3">
        <label className="form-label" htmlFor="titulo">
          Título
        </label>
        <input
          id="titulo"
          className="form-control"
          type="text"
          placeholder="Ingresa un título al comentario"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="comentario">
          Comentario
        </label>
        <textarea
          id="comentario"
          className="form-control"
          placeholder="Escribe tu comentario"
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      <button className="btn btn-primary" type="submit">
        Enviar
      </button>
    </form>
  );
};

export default NewPost;
