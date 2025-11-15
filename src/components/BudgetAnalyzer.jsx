import React, { useState } from "react";
import Navbar from "./Navbar";
import "../styles/BudgetAnalyzer.css";

const BudgetAnalyzer = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [budget, setBudget] = useState("");
  const [result, setResult] = useState(null);

  const analyzeTrip = (e) => {
    e.preventDefault();

    // Simple budget logic — can expand later
    let transport = "";
    let stay = "";
    let food = "";
    let places = "";

    if (budget < 2000) {
      transport = "🚌 Bus (Economical choice)";
      stay = "🏠 Hostel / Budget Lodge (~₹500-700 per night)";
      food = "🍲 Local street food or small dhabas";
      places = "🌆 Visit free attractions, parks, and beaches.";
    } else if (budget < 7000) {
      transport = "🚆 Train (AC Sleeper recommended)";
      stay = "🏨 2-Star Hotel (~₹1000-1500 per night)";
      food = "🍛 Try local restaurants or thalis";
      places = "🎡 Visit famous temples, museums, and markets.";
    } else if (budget < 15000) {
      transport = "✈️ Flight (Economy)";
      stay = "🏩 3-Star Hotel (~₹2000 per night)";
      food = "🍽️ Multi-cuisine restaurants";
      places = "🏖️ Visit city landmarks, shopping streets, and short tours.";
    } else {
      transport = "✈️ Flight (Comfort Class)";
      stay = "🏨 4-5 Star Hotel (~₹5000+ per night)";
      food = "🍷 Fine dining or buffet";
      places = "🗺️ Explore nearby destinations and guided tours.";
    }

    setResult({ from, to, budget, transport, stay, food, places });
  };

  return (
    <div className="budget-page">
      <Navbar />
      <div className="budget-container">
        <h2>💰 Travel Budget Analyzer</h2>
        <p>Plan your trip wisely according to your budget!</p>

        <form onSubmit={analyzeTrip}>
          <div className="form-group">
            <input
              type="text"
              placeholder="From City"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="To City"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Enter your budget (₹)"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
            />
          </div>
          <button type="submit">Analyze Trip</button>
        </form>

        {result && (
          <div className="result-box">
            <h3>✈️ Best Travel Plan from {result.from} to {result.to}</h3>
            <p><strong>Budget:</strong> ₹{result.budget}</p>
            <ul>
              <li>{result.transport}</li>
              <li>{result.stay}</li>
              <li>{result.food}</li>
              <li>{result.places}</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetAnalyzer;
