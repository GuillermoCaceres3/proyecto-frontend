import React from 'react';

import Header from '../../components/Header/Header'
import ControlledCarousel from '../../components/Carousel/ControlledCarousel';
import GalleryCenteredGrid from '../../components/SearchBar/SearchBar';
import HeroSection from '../../components/HeroSection/HeroSection';
import RecipesGrid from '../../components/RecipesGrid/RecipesGrid';
import KitsComponent from '../../components/KitsComponent/KitsComponent';
import PricingSection from '../../components/PricingSection/PricingSection';
import CommunityOpinions from '../../components/CommunityOpinions/CommunityOpinions';
import CommunityFeedback from '../../components/CommunityFeedback/CommunityFeedback';
import Footer from '../../components/Footer/Footer';
import { AuthContext } from '../../routes/AuthContext';
import { useContext } from 'react';
import LoggedHeader from '../../components/Logged-Header/loggedHeader';

import './Home.css';

function Home() {

  const { token, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return <div>Loading...</div>;
  }
return(
<>
  <div>
  {token ? <LoggedHeader /> : <Header />}     
  <div style={{ height: "70px" }}></div>
    <ControlledCarousel />
    <GalleryCenteredGrid />
    <div className='home-recepies-div'>
      <div className="container" style={{ width: "80%" }}>
        <HeroSection />
        <RecipesGrid />
      </div>
    </div>
    <KitsComponent />
    <PricingSection />
    {/*<CommunityOpinions />*/}
    <CommunityFeedback />
    <Footer />
  </div >
  </>
);
};

export default Home;