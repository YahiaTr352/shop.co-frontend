import React from "react";
import ImageOne from "../../../../assets/images/heroSection.png";
import "./heroSection.css";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <div className="heroSection-image-container">
      <img
        className="heroSection-image"
        src={ImageOne}
        alt="image"
      ></img>

      <div className="heroSection-text">
        <div className="heroSection-heading">
          <h2>FIND CLOTHES</h2>
          <h2>THAT MATCHES</h2>
          <h2>YOUR STYLE</h2>
        </div>

          <p className="heroSection-paragraph">Brow through our diverse range of meticulously cragted garments, designed <br/>  to bring out your individually and cater to your sense of style</p>
      
        <Link to="/brands">
        <button className="heroSection-button">Shop Now</button>
        </Link>
        <div className="heroSection-stats">
          <div>
            <h2>200+</h2>
            <p>International Brands</p>
          </div>

          <div>
            <h2>2000+</h2>
            <p>High-Quality Products</p>
          </div>

          <div>
            <h2>200+</h2>
            <p>Happy Customers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
