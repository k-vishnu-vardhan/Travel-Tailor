import React from "react";
import "../../styles/Category.css";
import { Link } from "react-router-dom";

const romantic = [
  {
    id: 1,
    name: "Udaipur, Rajasthan",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/lake-pichola-udaipur-rajasthan-2-attr-hero?qlt=82&ts=1742161994371",
    description: "The City of Lakes — candlelight dinners by the water.",
  },
  {
    id: 2,
    name: "Munnar, Kerala",
    image: "https://content.r9cdn.net/rimg/dimg/a9/dd/d6b29241-city-44818-166a7453734.jpg?width=1366&height=768&xhint=1600&yhint=1049&crop=true",
    description: "Tea estates, waterfalls, and misty romance.",
  },
  {
    id: 3,
    name: "Shimla, Himachal Pradesh",
    image: "https://c.ndtvimg.com/2025-01/tuhgraag_shimla_625x300_31_January_25.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=738",
    description: "Cozy hill town perfect for couples and snow views.",
  },
];

const Romantic = () => (
  <div className="category-page">
    <h2 className="category-title">💞 Romantic Getaways</h2>
    <div className="category-grid">
      {romantic.map((r) => (
        <div key={r.id} className="category-card">
          <img src={r.image} alt={r.name} className="category-img" />
          <h3>{r.name}</h3>
          <p>{r.description}</p>
          <Link to="/smartplanner" className="explore-btn">Plan Trip</Link>
        </div>
      ))}
    </div>
  </div>
);

export default Romantic;
