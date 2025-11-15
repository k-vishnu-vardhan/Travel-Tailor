import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const beaches = [
  {
    id: 1,
    name: "Baga Beach, Goa",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/3e/36/95/baga-sea-beach.jpg?w=800&h=-1&s=1",
    description: "Lively beach famous for parties, parasailing, and sunset views.",
  },
  {
    id: 2,
    name: "Radhanagar Beach, Andaman",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC3suQrl9djm18-6UtujqYThB7w1G7DCH9lQ&s",
    description: "Pristine white sand beach, often ranked among Asia’s best.",
  },
  {
    id: 3,
    name: "Varkala Beach, Kerala",
    image: "https://hblimg.mmtcdn.com/content/hubble/img/varkala/mmt/activities/m_activities_varkala_varkala_beach_l_403_537.jpg",
    description: "Peaceful cliffside beach, ideal for relaxation and yoga.",
  },
];

const Beaches = () => {
  return (
    <div className="category-page">
      <h2 className="category-title">🏖️ Popular Beaches in India</h2>
      <p className="category-subtitle">
        Sun, sand, and sea — India’s best coastal escapes.
      </p>

      <div className="category-grid">
        {beaches.map((beach) => (
          <div key={beach.id} className="category-card">
            <img src={beach.image} alt={beach.name} className="category-img" />
            <h3>{beach.name}</h3>
            <p>{beach.description}</p>
            <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Beaches;
