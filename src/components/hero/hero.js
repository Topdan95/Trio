import React from "react";
import "./hero.css";
import heroImage from "../../images/hero-models.svg";

function hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Classy & Beautiful</h1>
        <h2>Vintage Outfits</h2>
        <button>Shop full collection ↗</button>
      </div>

      <img src={heroImage} alt="Models" />
    </section>
  );
}

export default hero;
