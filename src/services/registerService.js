import axios from "axios";

export const registerUser = async (username, email, password) => {
    try {
        const response = await axios.post("http://localhost:3000/api/users/register", {
            username,
            email,
            password
        });
        return response.data;  
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || "Error al registrarse.");
        } else {
            throw new Error("Error del servidor. Intenta más tarde.");
        }
    }
};
