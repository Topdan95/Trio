import React from "react";
import "./categories.css";
import Look1 from "../../images/look1.svg";
import Look2 from "../../images/look2.svg";
import Look3 from "../../images/look3.svg";

const categories = [ "Gowns", "Two pieces", "Tops", "Skirts", "Jumpsuit", ];

function Categories() {
  return (
    /* MAIN BACKGROUND */
    <section className="categories-wrapper">
        
    <section className="categories-section">
      
        {/* SECTION TITLE */}
        <h2 className="categories-title">What are you looking for?</h2>
      
        <div className="categories-container">

        {/* LEFT – CATEGORY LIST */}
        <div className="category-list">
          {categories.map((item, index) => (
            <button key={index} className="category-btn">
              {item}
              <span>→</span>
            </button>
          ))}
        </div>

        {/* CENTER – IMAGES */}
        <div className="category-images">
            <img src={Look1} alt="look 1" />
            <img src={Look2} alt="look 2" />
            <img src={Look3} alt="look 3" />
        </div>

        {/* RIGHT – DISCOVER */}
        <div className="discover-box">
          <span>Discover →</span>
        </div>
      </div>

      {/* BOTTOM BUTTON */}
      <div className="shop-all">
        <button>
          Shop all dresses <span>↗</span>
        </button>
      </div>
    </section>
    </section>
  );
}

export default Categories;
