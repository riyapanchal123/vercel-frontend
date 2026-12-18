
import React from "react";
import "./Collections.css";
<style>
@import url('https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Oxanium:wght@200..800&display=swap');
</style>

function Collections() {
  return (
    <section className="collections">

      <div className="collection_header">OUR COLLECTIONS
      <div className="ulines">
        <div className="uline1"></div>
        <div className="uline2"></div>
      </div>
      </div>
      

      <div className="collection-box">

        <div className="collection-card">
            <img src="/images/men.svg" alt="Men Collection" />
            <div className="card_content">
                <div className="header_text">Men’s Collection</div>
                <div className="text">Men’s clothing combines style, comfort, and functionality for every occasion</div>
                <button>SHOP NOW</button>
            </div>
        </div>

        <div className="collection-card">
          <img src="/images/women.svg" alt="Women Collection" />
          <div className="card_content">
                <div className="header_text">Women's Collection</div>
                <div className="text">Women’s clothing offers a perfect blend of style, elegance, and comfort for every occasion.</div>
                <button>SHOP NOW</button>
            </div>
        </div>

        <div className="collection-card">
          <img src="/images/kids.svg" alt="Kids Collection" />
          <div className="card_content">
            <div className="header_text">Kids Collection</div>
            <div className="text">Kids’ clothing is designed to combine comfort, durability, and fun styles for every adventure.</div>
            <button>SHOP NOW</button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Collections;
