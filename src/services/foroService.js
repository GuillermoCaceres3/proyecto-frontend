import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/posts`;

export const fetchAllPosts = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error al obtener los posts:", error.response?.data || error.message);
    throw error;
  }
};


export const createPost = async (title, content, author) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Token no encontrado. Por favor, inicia sesión.");
    }

    const response = await axios.post(
      API_URL,
      {
        title,
        content,
        author,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error al crear el post:", error.response?.data || error.message);
    throw error;
  }
};
