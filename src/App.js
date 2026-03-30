
//Each main "componenet" of code ie: header, footer, bleh is imported from their individual .js
//Follow import paths ifs unclear:
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import { Link } from 'react-router-dom'; //test link 

import './App.css';
import HeaderBJP from './components/header';
import HomePageBJP from './pages/homePage';
import AboutBJP from './pages/about';
import FooterBJP from './components/footer';
import SignupFormBJP from './pages/SignupForm';
import TechnicalBJP from './pages/technical';
import FAQBJP from './pages/FAQ';

function App() {
  //Main-Page Background images are constrained here. I think other images will be called in their own file?
  //original andrew images have _BJLogo added. dunno what the fuck an avif is but what do i know about pixels.
  const floralFixed = {
    backgroundImage: `url("/img/floralpattern_BJLogo.avif")`,
    backgroundAttachment: 'fixed',
    backgroundSize: 'cover',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: -5
  };

  const gradientScroll = {
    backgroundImage: `linear-gradient(180deg, rgba(72, 40, 24, 0.1) 20%, rgba(72, 40, 24, 0.7) 50%, rgba(72, 40, 24, 1) 100%)`,
    position: 'relative',
    display: 'block',
    zIndex: -4,
    minHeight: '150vh', //edit?
    width: '100%',
    margin: 0,
    padding: '0px'
  };

  const paperImageTexture = {
    marginTop: 'auto',
    backgroundImage: 'url("/img/paper_BJLogo.avif")',
    backgroundSize: 'cover',
    borderRadius: '15px',
    padding: '10px 10px',
    margin: '40px',
    width: '90%',
    maxWidth: '1500px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)', // fix i dont like it.
    zIndex: 1, //this might be a temporary solution to a bigger problem. nav bar wont work on scroll down
  };

  return (
    <Router>
      <div className='WebPageWrapper'>
        <div className="floralBackground" style={floralFixed}></div>
        <div className="contentLayer" style={gradientScroll}>

        <HeaderBJP />

          <Routes>

            <Route path='/'           element={<HomePageBJP paperImageTexture={paperImageTexture} />} />
            <Route path='/about'      element={<AboutBJP />} />
            <Route path='/signupform' element={<SignupFormBJP/>} />
            <Route path='/technical'  element={<TechnicalBJP/>} />
            <Route path='/FAQ'        element={<FAQBJP/>}/>

          </Routes>

        <FooterBJP />

        </div> {/*Gradient Scroll Background Div*/}
      </div> {/*WebPageWrapper Div*/}
    </Router>
  );
}

export default App;