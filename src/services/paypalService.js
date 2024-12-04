import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const createSubscription = async (subscriptionData) => {
    try {
        const response = await axios.post(`${API_URL}/paypal/create-subscription`, subscriptionData);
        return response.data;
    } catch (error) {
        console.error('Error creating subscription:', error.message);
        throw error;
    }
};

export const createPayment = async (paymentData) => {
    try {
        const response = await axios.post(`${API_URL}/paypal/create-order`, paymentData);
        return response.data;
    } catch (error) {
        console.error('Error creating subscription:', error.message);
        throw error;
    }
};