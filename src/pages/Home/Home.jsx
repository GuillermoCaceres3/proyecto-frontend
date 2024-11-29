import React from 'react';

import Header from '../../components/Header/Header'
import SimpleSlider from '../../components/SimpleSlider/SimpleSlider';
import GalleryCenteredGrid from '../../components/GalleryCenteredGrid/GalleryCenteredGrid';
import Footer from '../../components/Footer/Footer'

const Home = () => (
  <div>
    <Header />
    <div style={{ height: "8rem" }}></div>
    <SimpleSlider />
    <GalleryCenteredGrid />
    <Footer />
  </div>
);

export default Home;