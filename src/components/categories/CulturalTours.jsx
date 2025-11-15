import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const cultural = [
  {
    id: 1,
    name: "Varanasi, Uttar Pradesh",
    image: "https://kashiyatra.in/wp-content/uploads/2023/10/dashashwamedh-ghat-evening-ganga-aarti.jpg",
    description: "The spiritual capital of India on the banks of Ganga.",
  },
  {
    id: 2,
    name: "Madurai, Tamil Nadu",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/71/bf/0e/madurai-meenakshi-temple.jpg?w=1000&h=1000&s=1",
    description: "Famous Meenakshi Temple — Dravidian architecture.",
  },
  {
    id: 3,
    name: "Puri, Odisha",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/sri-jagannath-temple-puri-odisha-hero?qlt=82&ts=1726663775457",
    description: "Jagannath Temple — centuries-old spiritual tradition.",
  },
];

const CulturalTours = () => (
  <div className="category-page">
    <h2 className="category-title">🧭 Cultural Tours</h2>
    <div className="category-grid">
      {cultural.map((c) => (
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

export default CulturalTours;
