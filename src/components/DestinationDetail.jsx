import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../styles/Destination.css";

const destinationData = {
  goa: {
    name: "Goa",
    image:
      "https://i0.wp.com/stampedmoments.com/wp-content/uploads/2023/09/palolem-beach-south-goa.jpg?fit=1024%2C768&ssl=1",
    description:
      "Golden beaches, water sports, and tropical sunshine make Goa India’s favorite holiday escape.",
    highlights: ["Baga Beach", "Fort Aguada", "Anjuna Market", "Dudhsagar Falls"],
  },
  hyderabad: {
    name: "Hyderabad",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/98/f7/df/charminar.jpg?w=1400&h=1400&s=1",
    description:
      "The City of Pearls, famous for its Charminar, Golconda Fort, and iconic Hyderabadi biryani.",
    highlights: ["Charminar", "Golconda Fort", "Ramoji Film City", "Hussain Sagar"],
  },
  manali: {
    name: "Manali",
    image:
      "https://discoverkullumanali.in/wp-content/uploads/2019/10/Tourists-enjoy-snow-at-Rohtang-pass-6.jpg",
    description:
      "Manali offers adventure sports, snow-covered peaks, and a calm mountain retreat.",
    highlights: ["Solang Valley", "Hadimba Temple", "Rohtang Pass", "Old Manali"],
  },
  // ✅ add more destinations here as needed
};

const DestinationDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  const dest = destinationData[name.toLowerCase()];

  if (!dest) {
    return (
      <div className="destination-page">
        <p className="not-found">❌ Destination not found.</p>
        <Link to="/alldestinations" className="back-btn">
          ← Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="destination-page">
      <img src={dest.image} alt={dest.name} className="destination-banner" />
      <div className="destination-info">
        <h2>{dest.name}</h2>
        <p>{dest.description}</p>

        <h3>📍 Popular Attractions</h3>
        <ul>
          {dest.highlights.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <div className="buttons-container">
          <Link to="/alldestinations" className="back-btn">
            ← Back
          </Link>
          <button className="plan-btn" onClick={() => navigate("/smartplanner")}>
            🧭 Plan Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
