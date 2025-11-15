import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const heritage = [
  {
    id: 1,
    name: "Taj Mahal, Agra",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDNnQllBLm-A-WeCrOB7mdjHpHC_NZ_ejsig&s",
    description: "The symbol of love — UNESCO heritage monument.",
  },
  {
    id: 2,
    name: "Hampi, Karnataka",
    image: "https://thefederal.com/file/2022/09/Hampi.jpg",
    description: "Ancient ruins of Vijayanagara Empire.",
  },
  {
    id: 3,
    name: "Jaipur City Palace",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0JtSuSxZbmPucpm4PTmJn_Gzd0iP_ME3bCw&s",
    description: "Rajasthan’s royal architecture at its finest.",
  },
];

const Heritage = () => (
  <div className="category-page">
    <h2 className="category-title">🏰 Heritage Sites</h2>
    <div className="category-grid">
      {heritage.map((h) => (
        <div key={h.id} className="category-card">
          <img src={h.image} alt={h.name} className="category-img" />
          <h3>{h.name}</h3>
          <p>{h.description}</p>
          <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
        </div>
      ))}
    </div>
  </div>
);

export default Heritage;
