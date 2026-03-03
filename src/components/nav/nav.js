import React from "react";
import "./nav.css";
import logo from "../../images/logo.svg";
import hamburger from '../../images/hamburger.svg'

function nav() {
const toggleNavbar = () => {
    
    document.querySelector(".mobile-navigations").classList.toggle("toggle-nav");

    window.onscroll = () => {
      document.querySelector(".mobile-navigations").classList.remove("toggle-nav");

  };
};

  return (
    <div>   
      <nav className="navbar">
      <ul className="left">
        <li>Home</li>
        <li>Shop</li>
        <li>Collections</li>
        <li>Blog</li>
        <li>Contact Us</li>
      </ul>

      <div className="mobile-navbar">
        <div className="mobile-container">
          <div className="hamburger">
            <img src={hamburger} alt="hamburger" onClick={toggleNavbar}/>
            <div className="mobile-navigations">
              <div className="sign">
                <div className="signin">Home</div>
                <div className="login">Shop</div>
                <div className="sign-up">Collections</div>
                <div className="signin">Blog</div>
                <div className="login">Contact Us</div>
                <div className="sign-up">Search</div>
                <div className="signin">Account</div>
                <div className="login">Cart</div>
                <div className="sign-up">Favorites</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <img src={logo} alt="trio" />

      <ul className="right">
        <li>Search</li>
        <li>Account</li>
        <li>Cart</li>
        <li>Favorites</li>
      </ul>
    </nav>
  </div>
 
  );
}

export default nav;