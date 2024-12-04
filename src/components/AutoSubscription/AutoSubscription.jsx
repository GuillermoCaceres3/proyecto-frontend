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
    <>
      {error && <Alert variant="danger">{error}</Alert>}
      <Button onClick={handleSubscription}>
        Suscribirse Ahora
      </Button>
    </>
  );
};

export default AutoSubscription;
