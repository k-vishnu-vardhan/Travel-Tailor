import React, { useState } from "react";
import Navbar from "./Navbar";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [travelMode, setTravelMode] = useState("Any");

  const navigate = useNavigate();

  const destinations = [
    { name: "🏖️ Beaches", path: "beaches" },
    { name: "🏔️ Mountains", path: "mountains" },
    { name: "🏕️ Adventure", path: "adventure" },
    { name: "🏙️ City Tours", path: "city-tours" },
    { name: "🐘 Wildlife", path: "wildlife" },
    { name: "💞 Romantic", path: "romantic" },
    { name: "🏰 Heritage", path: "heritage" },
    { name: "🧭 Cultural Tours", path: "cultural-tours" },
  ];

  const filtered = destinations.filter((place) =>
    place.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = () => {
    navigate("/destinations", {
      state: { location, budget, days, travelMode },
    });
  };

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="dashboard-content">
        <div className="content-box">
          <h2>🌍 Explore Your Next Destination</h2>
          <p>Find your dream location and plan your perfect trip!</p>

          {/* 🧭 Search Inputs */}
          <div className="multi-search">
            <input
              type="text"
              placeholder="Search destination type (e.g., beaches, hills)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter your city or location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <input
              type="number"
              placeholder="Enter your budget (₹)"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
            <input
              type="number"
              placeholder="Number of days"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
            <select
              value={travelMode}
              onChange={(e) => setTravelMode(e.target.value)}
            >
              <option value="Any">Travel Mode</option>
              <option value="Bus">Bus</option>
              <option value="Train">Train</option>
              <option value="Flight">Flight</option>
              <option value="Car">Car</option>
            </select>

            <button className="search-btn" onClick={handleSearch}>
              🔍 Search
            </button>
          </div>

          {/* 🏖️ Destination Options */}
          <div className="options-grid">
            {filtered.map((item, index) => (
              <div
                key={index}
                className="option-card"
                onClick={() => navigate(`/category/${item.path}`)}
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
