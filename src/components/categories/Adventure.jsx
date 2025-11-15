import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const adventures = [
  {
    id: 1,
    name: "Rishikesh, Uttarakhand",
    image: "https://www.travelandleisureasia.com/in/wp-content/uploads/sites/2/2020/09/Inside-image-Rishikesh11.jpg",
    description: "River rafting, bungee jumping, and yoga retreats.",
  },
  {
    id: 2,
    name: "Leh-Ladakh",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/51/22/a3/caption.jpg?w=600&h=400&s=1",
    description: "Bike rides through mountain passes and crystal lakes.",
  },
  {
    id: 3,
    name: "Andaman Islands",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-1ddUXPX9Pwi9D3HekNoqQqQXUpkEcnK8yw&s",
    description: "Scuba diving and underwater adventure paradise.",
  },
];

const Adventure = () => (
  <div className="category-page">
    <h2 className="category-title">🚵 Adventure Destinations</h2>
    <div className="category-grid">
      {adventures.map((a) => (
        <div key={a.id} className="category-card">
          <img src={a.image} alt={a.name} className="category-img" />
          <h3>{a.name}</h3>
          <p>{a.description}</p>
          <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
        </div>
      ))}
    </div>
  </div>
);

export default Adventure;
