import React from "react";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1>Welcome to the Recipe App!</h1>
      <p>Discover delicious recipes and organize your favorite dishes.</p>
    </div>
  );
};

// Opcional: Estilos inline (puedes usar CSS en lugar de esto)
const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "'Arial', sans-serif",
  },
};

export default Home;