import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <header className="navbar">
          <h1 className="logo">SPACE <span>Y</span></h1>
          <nav>
            <a href="#">Services</a>
            <a href="#">Blog</a>
            <a href="#">Shop Now</a>
          </nav>
        </header>

        <div className="hero-content">
          <h2>Creativity is a Most</h2>
          <h2 className="highlight">Valuable Asset</h2>
          <p>
            Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum
            dolor sit amet. Lorem ipsum dolor sit amet.
          </p>
          <button>Get Started</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;