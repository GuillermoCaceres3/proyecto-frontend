import React, { useState } from 'react';

import { createPayment } from '../../services/paypalService';

import Header from "../../components/Header/Header.jsx";
import "./CartShop.css"
import LoggedHeader from "../../components/Logged-Header/loggedHeader";
import { AuthContext } from "../../routes/AuthContext";
import { useContext } from "react";

function CartShop() {
    const cartItems = [
        {
            id: 1,
            image: "/assets/img/oranges-green-red-apples.jpg",
            name: "Kit de frutas y vegetales",
            description: "Manzanas, Fresas, Peras, Cebollas, Chiles, Tomates",
            price: 7.99,
            quantity: 1,
        },
        {
            id: 2,
            image: "/assets/img/fresh-packaged-pork-meat-isolated-white-background.jpg",
            name: "Kit de carnes",
            description: "Carne de res, Cerdo, Pollo, Chorizos, Salchichas",
            price: 25.0,
            quantity: 2,
        },
    ];

    /*const [cartItems, setCartItems] = useState([]);

    // Función para obtener los artículos del carrito desde la API
    const fetchCartItems = async () => {
        try {
            const response = await fetch("http://localhost:3000/cart/USER_ID");
            const data = await response.json();
            setCartItems(data);
        } catch (error) {
            console.error;
        }
    };

    // Función para actualizar la cantidad de un artículo
    const updateQuantity = async (id, quantity) => {
        try {
            await fetch(`http://localhost:3000/cart/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ quantity }),
            });
            setCartItems((items) =>
                items.map((item) => (item.id === id ? { ...item, quantity } : item))
            );
        } catch (error) {
            console.error;
        }
    };

    // Función para eliminar un artículo del carrito
    const removeItem = async (id) => {
        try {
            await fetch(`h`${import.meta.env.VITE_API_URL}/cart``, {
                method: "DELETE",
            });
            setCartItems((items) => items.filter((item) => item.id !== id));
        } catch (error) {
            console.error;
        }
    };
    useEffect(() => {
        fetchCartItems();
    }, []);
*/

    const [error, setError] = useState(null);

    const handlePayment = async () => {
        setError(null);
        try {
            const amount = cartItems
                .reduce((total, item) => total + item.price * item.quantity, 0)
                .toFixed(2); 
    
            const paymentData = { amount: amount, };
    
            const result = await createPayment(paymentData);
    
            const approvalUrl = result.data?.approvalUrl;
    
            if (approvalUrl) {
                window.location.href = approvalUrl;
            } else {
                throw new Error('Approval URL not found.');
            }
        } catch (err) {
            console.error(err);
            setError('Error al iniciar el pago. Por favor, inténtalo de nuevo.');
        }
    };

    const { token, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div>Loading...</div>;
    }
    

    return (
        <>
      {token ? <LoggedHeader /> : <Header />}     
      <div className="cart-container">
                <h1 className="cart-title">SazónBox Shop</h1>
                <div className="cart-items">
                    {cartItems.map((item) => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} className="item-image" />
                            <div className="item-details">
                                <h2 className="item-name">{item.name}</h2>
                                <p className="item-description">{item.description}</p>
                                <div className="item-controls">
                                    <span className="item-price">${item.price.toFixed(2)}</span>
                                    <input
                                        type="number"
                                        className="item-quantity"
                                        value={item.quantity}
                                        readOnly
                                    />
                                </div>
                            </div>
                            <button className="remove-button"><i class="far fa-trash-alt"></i></button>
                        </div>
                    ))}
                </div>
                <div className="cart-summary">
                    <h2 className="title-re">Resumen</h2>
                    <p className="total">
                        Total: $
                        {cartItems
                            .reduce((total, item) => total + item.price * item.quantity, 0)
                            .toFixed()}
                    </p>
                    <button className="checkout-button" onClick={handlePayment}>Realizar Compra</button>
                </div>
            </div>
        </>
    );
};

export default CartShop;
