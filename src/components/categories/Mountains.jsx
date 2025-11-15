import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const mountains = [
  {
    id: 1,
    name: "Manali, Himachal Pradesh",
    image: "https://static.toiimg.com/photo/msid-115938932,width-96,height-65.cms",
    description: "Snowy peaks, Solang Valley adventures, and cozy stays.",
  },
  {
    id: 2,
    name: "Darjeeling, West Bengal",
    image: "https://media.tacdn.com/media/attractions-splice-spp-360x240/16/22/52/4d.jpg",
    description: "Queen of hills — tea gardens and Kanchenjunga view.",
  },
  {
    id: 3,
    name: "Ooty, Tamil Nadu",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9UlRPcrWuH9Q6nMiRnwZ3ANeJ1bMH4KhiqQ&s",
    description: "Serene lakes, toy train, and Nilgiri hills.",
  },
];

const Mountains = () => (
  <div className="category-page">
    <h2 className="category-title">🏔️ Famous Hill Stations</h2>
    <div className="category-grid">
      {mountains.map((m) => (
        <div key={m.id} className="category-card">
          <img src={m.image} alt={m.name} className="category-img" />
          <h3>{m.name}</h3>
          <p>{m.description}</p>
          <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
        </div>
      ))}
    </div>
  </div>
);

export default Mountains;
