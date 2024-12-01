import React from 'react';

import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from '../ExampleCarouselImage';

import "../../assets/bootstrap/css/bootstrap.min.css";
import './ControlledCarousel.css';

function ControlledCarousel() {
  const [index, setIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  useEffect(() => {
    const container = document.querySelector(".carousel-inner");
    const handleScroll = () => {
      setScrollPosition(container.scrollTop);
    };
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    console.log(scrollPosition);
  }, [scrollPosition]);  
  
  return (
    <Carousel
      activeIndex={index}
      onSelect={handleSelect} >
      <Carousel.Item>
        <ExampleCarouselImage
          src="src/assets/img/kaboompics_honey-and-spices-on-kitchen-cabinet-30743.jpg"
          alt="Transforma tu cocina con SazónBox"
          style={{ transform: `scale(${1 + scrollPosition / 1000})` }}
        />
        <Carousel.Caption className="custom-caption">
          <h3>Transforma tu cocina con SazónBox</h3>
          <p>
            Ahorra tiempo y disfruta cocinando con nuestros kits, incluye lo que necesitas para crear recetas deliciosas.
          </p>
          <Button className="me-2" href="/recepie" size="lg" variant="primary">
            Comprar Kit
          </Button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage
          src="src/assets/img/kaboompics_croissants-puff-pastry-powdered-sugar-and-raspberries-13041.jpg"
          alt="Descubre la magia de hornear"
          style={{ transform: `scale(${1 + scrollPosition / 1000})` }}
        />
        <Carousel.Caption className="custom-caption">
          <h3>Descubre la magia de hornear</h3>
          <p>Recetas fáciles y deliciosas que harán que tu cocina se llene de sabor y dulzura</p>
          <Button className="me-2" href="/recepie" size="lg" variant="primary">
            Explorar recetas
          </Button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage
          src="src/assets/img/pavo.jpg"
          alt="Nutrición en cada receta"
          style={{ transform: `scale(${1 + scrollPosition / 1000})` }}
        />
        <Carousel.Caption className="custom-caption">
          <h3>Explora nuestras recetas de temporada</h3>
          <p>
            ¡Descubre nuestras deliciosas recetas de temporada y sorprende a todos con los mejores sabores!
          </p>
          <Button className="me-2" href="/recepie" size="lg" variant="primary">
            Descúbrelas ya
          </Button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default ControlledCarousel;
