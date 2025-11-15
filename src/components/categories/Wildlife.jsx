import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const wildlife = [
  {
    id: 1,
    name: "Ranthambore National Park, Rajasthan",
    image: "https://assets.cntraveller.in/photos/60ba1a12a1a415b43b10bcfa/master/w_1600%2Cc_limit/Arrows-Girl-Padam-Lake-Ranthambore-1620.jpg",
    description: "Spot Bengal tigers and ancient fort ruins.",
  },
  {
    id: 2,
    name: "Jim Corbett, Uttarakhand",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUlhPBSF3fCsz9xOIpHcgAFEP0uZgQIsG_9w&s",
    description: "India’s first national park — elephants and leopards galore.",
  },
  {
    id: 3,
    name: "Kaziranga, Assam",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZC7yqtFH6zvqu6uwE6Q92SIUNaEC5AadYbQ&s",
    description: "UNESCO park — home to the one-horned rhinoceros.",
  },
];

const Wildlife = () => (
  <div className="category-page">
    <h2 className="category-title">🐘 Wildlife Adventures</h2>
    <div className="category-grid">
      {wildlife.map((w) => (
        <div key={w.id} className="category-card">
          <img src={w.image} alt={w.name} className="category-img" />
          <h3>{w.name}</h3>
          <p>{w.description}</p>
          <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
        </div>
      ))}
    </div>
  </div>
);

export default Wildlife;
