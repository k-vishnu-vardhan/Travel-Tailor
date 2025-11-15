import React from "react";
import Navbar from "./Navbar";
import "../styles/MyTrips.css";

const MyTrips = () => {
  const trips = [
    {
      name: "Bali, Indonesia",
      date: "15 Dec 2025",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      name: "Swiss Alps",
      date: "3 Jan 2026",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      name: "Paris, France",
      date: "20 Jan 2026",
      img: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade",
    },
  ];

  return (
    <div className="mytrips-page">
      <Navbar />
      <div className="mytrips-container">
        <h2>My Trips</h2>
        <div className="trip-grid">
          {trips.map((trip, index) => (
            <div className="trip-card" key={index}>
              <img src={trip.img} alt={trip.name} />
              <h3>{trip.name}</h3>
              <p>📅 {trip.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyTrips;
