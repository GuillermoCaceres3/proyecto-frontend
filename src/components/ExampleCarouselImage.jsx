import React from 'react';

function ExampleCarouselImage({ src }) {
  return (
    <img
      src={src}
      style={{ width: '100%', height: '95vh', objectFit: 'cover' , transition: 'transform 0.3s ease-out' , }}
    />
  );
}

export default ExampleCarouselImage;