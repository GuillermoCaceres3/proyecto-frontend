import React, { useState } from 'react';
import { Button, Container, Alert } from 'react-bootstrap';
import { createSubscription } from '../../services/paypalService';

const AutoSubscription = () => {
  const [error, setError] = useState(null);

  const handleSubscription = async () => {
    setError(null);
    try {
      const subscriptionData = { email_address: "customer@example.com" };
      const result = await createSubscription(subscriptionData);

      const approvalUrl = result.data?.approvalUrl;

      if (approvalUrl) {
        window.location.href = approvalUrl;
      } else {
        throw new Error('Approval URL not found.');
      }
    } catch (err) {
      console.error(err); 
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
