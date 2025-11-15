import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const cities = [
  {
    id: 1,
    name: "Delhi",
    image: "https://deih43ym53wif.cloudfront.net/Rajpath-delhi-shutterstock_1195751923.jpg_7647e1aad2.jpg",
    description: "India Gate, Red Fort, and buzzing markets.",
  },
  {
    id: 2,
    name: "Mumbai",
    image: "https://res.cloudinary.com/ddjuftfy2/image/upload/f_webp,c_fill,q_auto/memphis/xlarge/1014015423_Mumbai.jpg",
    description: "Marine Drive, Gateway of India, and Bollywood charm.",
  },
  {
    id: 3,
    name: "Hyderabad",
    image: "https://cdn.siasat.com/wp-content/uploads/2025/10/Untitled-design-2025-10-28T161815.193.jpg",
    description: "Charminar, Golconda Fort, and delicious biryani.",
  },
];

const CityTours = () => (
  <div className="category-page">
    <h2 className="category-title">🏙️ City Tours</h2>
    <div className="category-grid">
      {cities.map((c) => (
        <div key={c.id} className="category-card">
          <img src={c.image} alt={c.name} className="category-img" />
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
        </div>
      ))}
    </div>
  </div>
);

export default CityTours;
