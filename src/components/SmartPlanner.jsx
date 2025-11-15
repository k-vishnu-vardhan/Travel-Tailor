import React, { useState } from "react";
import Navbar from "./Navbar";
import "../styles/SmartPlanner.css";

const SmartPlanner = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState(""); // ✅ New state for trip duration
  const [plan, setPlan] = useState(null);

  const handlePlan = (e) => {
    e.preventDefault();

    if (!from || !to || !budget || !days) {
      alert("Please fill all fields");
      return;
    }

    const b = Number(budget);
    const d = Number(days);
    let transport = "";
    let hotel = "";
    let food = "";
    let attractions = [];

    // ✅ Budget-based travel recommendation
    if (b < 2000) {
      transport = "🚌 Bus (Cheapest and suitable for short distance)";
      hotel = "🏠 Budget Lodge or Hostel (₹400–700/night)";
      food = "🍛 Local dhabas or street food stalls";
    } else if (b < 7000) {
      transport = "🚆 Train (AC Sleeper or Chair Car for comfort)";
      hotel = "🏨 2-Star Budget Hotel (₹1000–1500/night)";
      food = "🍴 Local family restaurants or city thali places";
    } else if (b < 15000) {
      transport = "✈️ Flight (Economy)";
      hotel = "🏩 3-Star Hotel (₹2000–4000/night)";
      food = "🍲 Multi-cuisine restaurants or fine dine cafes";
    } else {
      transport = "✈️ Flight (Comfort Class)";
      hotel = "🏨 4–5 Star Hotels (₹5000+/night)";
      food = "🍽️ Luxury restaurants or buffets";
    }

    // ✅ City-based attractions
    const cityPlaces = {
      hyderabad: ["Charminar", "Golconda Fort", "Hussain Sagar", "Ramoji Film City"],
      mumbai: ["Gateway of India", "Marine Drive", "Juhu Beach", "Colaba Causeway"],
      delhi: ["Red Fort", "India Gate", "Qutub Minar", "Lotus Temple"],
      chennai: ["Marina Beach", "Kapaleeshwarar Temple", "Vivekananda House"],
      bangalore: ["Lalbagh", "Cubbon Park", "Bannerghatta Zoo", "MG Road"],
      goa: ["Baga Beach", "Fort Aguada", "Anjuna Market", "Dudhsagar Falls"],
      armoor: ["Sri Navanatha Siddeswara Temple", "Kanteshwar Temple", "Basar Saraswati Temple"],
    };

    const lowerCity = to.toLowerCase();
    let baseAttractions =
      cityPlaces[lowerCity] || ["Explore local markets", "Try famous food", "Visit nearby parks"];

    // ✅ Days-based logic: suggest more or fewer attractions
    if (d <= 2) {
      attractions = baseAttractions.slice(0, 2);
    } else if (d <= 4) {
      attractions = baseAttractions.slice(0, 3);
    } else {
      attractions = baseAttractions;
      attractions.push("🧭 Explore nearby weekend spots");
    }

    setPlan({ from, to, budget, days, transport, hotel, food, attractions });
  };

  return (
    <div className="planner-page">
      <Navbar />
      <div className="planner-container">
        <h2>🧭 Smart Travel Planner</h2>
        <p>Plan your trip based on your budget, days, and destination!</p>

        <form onSubmit={handlePlan}>
          <div className="planner-inputs">
            <input
              type="text"
              placeholder="From City"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
            <input
              type="text"
              placeholder="To City"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
            <input
              type="number"
              placeholder="Enter Budget (₹)"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
            {/* ✅ New Input for Days */}
            <input
              type="number"
              placeholder="Number of Days"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </div>

          <button type="submit">Generate Plan</button>
        </form>

        {plan && (
          <div className="plan-result">
            <h3>
              ✈️ {plan.from} → {plan.to}
            </h3>
            <p>💰 Budget: ₹{plan.budget}</p>
            <p>📅 Duration: {plan.days} days</p>

            <div className="plan-grid">
              <div className="card">
                <h4>🚗 Transport Suggestion</h4>
                <p>{plan.transport}</p>
              </div>

              <div className="card">
                <h4>🏨 Stay Option</h4>
                <p>{plan.hotel}</p>
              </div>

              <div className="card">
                <h4>🍴 Food Recommendation</h4>
                <p>{plan.food}</p>
              </div>

              <div className="card">
                <h4>📍 Top Attractions</h4>
                <ul>
                  {plan.attractions.map((p, index) => (
                    <li key={index}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartPlanner;
