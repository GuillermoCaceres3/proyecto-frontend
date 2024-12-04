import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/users/login`;

export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(API_URL, { email, password });
    const { token } = response.data;

    if (token) {
      localStorage.setItem("token", token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }

    return token;
  } catch (error) {
    throw error;
  }
};
