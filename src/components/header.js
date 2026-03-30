
import React, { useState, useEffect } from 'react';
import './header.css';
import { Link, useLocation } from 'react-router-dom';

//backticks ( `x + y` ) = math or variables. lets you mix units.
//window    ( ${var.  ) = `i have ${cows}.` <=> "i have: " + cows +"."
function HeaderBJP() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);

  const isHomePage = location.pathname === "/";

  const navStyle = {
    transform: `translateY (${scrollProgress * 10}px)`, 
    opacity: 0.5 + (scrollProgress * 0.5), 
   
  };

  //SCROLL WHEEL PROGRESS TRACKER. returns "position"
  useEffect(() => {

if (!isHomePage) {
      setScrollProgress(1); // Force it to the "fully shrunk" state
      return;
    }



    const handleScroll = () => {
      const maxScroll = 400;
      const currentScroll = window.scrollY;
      const progress = Math.min(currentScroll / maxScroll, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);


  //size of header based on scroll position
  const headerStyle = {
    height: `${100 - (scrollProgress * 86)}vh`,
    backgroundColor: `rgba(9, 0, 1, ${scrollProgress * 0.9})`,
    padding: `${20 - (scrollProgress * 15)}px 0`
  };
  //size of logo based on scroll position
  const logoStyle = {
    width: `${90 - (scrollProgress * 70)}%`,
    maxWidth: `${1000 - (scrollProgress * 750)}px`
  };
  //opacity of arrow based on scroll position
  const arrowStyle = {
    opacity: 1 - (scrollProgress * 2),
    transform: `translateY(${scrollProgress * 50}px)`
  };

  return (
    <header className="main-header" style={headerStyle}>

      <nav className="nav-links" style={navStyle}>
        <a href="/">Home</a>
        <Link to="/about">About</Link>
        <Link to="/technical">Technical</Link>
        <Link to="/signupForm">SIGN UP PLS</Link>
      </nav>

      <div className="logo-area">
        <img
          src="/img/banner_BJLogo.avif"
          className="bj-logo"
          alt="Brother Jonathan Pins"
          style={logoStyle}
        />
      </div>

      <div className="arrow-area" style={arrowStyle}>
        <span className="down-arrow">⌵</span>
      </div>

    </header>
  );
}

export default HeaderBJP;