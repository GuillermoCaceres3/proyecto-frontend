import React, { useState } from 'react';
import axios from 'axios';
import { Button, Container, Alert } from 'react-bootstrap';

const AutoSubscription = () => {
  const [error, setError] = useState(null);

  const handleSubscription = async () => {
    setError(null);
    try {
      const response = await axios.post(`${process.env.API_URL}/paypal/create-subscription`);
      const { approvalUrl } = response.data;

      window.location.href = approvalUrl;
    } catch (error) {
      setError('Error al iniciar la suscripción. Por favor, inténtalo de nuevo.');
    }
  };

  return (
    <Container className="text-center mt-5">
      <h1>Suscríbete a SazonBox</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Button variant="primary" size="lg" onClick={handleSubscription}>
        Suscribirse Ahora
      </Button>
    </Container>
  );
};

export default AutoSubscription;
