import React, { useState, useEffect } from "react";
import "./nav.css";
import Logo from "../assets/logo.svg";
import Shop from "../assets/shopping-basket.svg";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-top">
        <div className="nav-left">
          <img src={Logo} alt="Logo" />
        </div>
        <div className="nav-right">
          <div className="nav1">
            <p>All Products</p>
            <p>Become a Reseller</p>
            <p>Merch Store</p>
            <p>Market Place</p>
          </div>
          <div className="nav2">
            <a href="/signin">Sign in</a>
            <p>Create Account</p>
            <img src={Shop} alt="Shop" />
          </div>
        </div>
      </div>
      <div className="nav-footer">
        <button className={`changed ${scrolled ? "scrolled" : ""}`}>
          Menu
        </button>
        <input
          type="text"
          placeholder="Quick Search"
          className={`quicksearch ${scrolled ? "scrolled" : ""}`}
        />
      </div>
    </div>
  );
};

export default Navigation;
