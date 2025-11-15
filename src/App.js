// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AllDestinations from "./components/AllDestinations";
import Destination from "./components/Destination";
import SmartPlanner from "./components/SmartPlanner";
import MyTrips from "./components/MyTrips";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Beaches from "./components/categories/Beaches";

import Mountains from "./components/categories/Mountains";
import Adventure from "./components/categories/Adventure";
import CityTours from "./components/categories/CityTours";
import Wildlife from "./components/categories/Wildlife";
import Romantic from "./components/categories/Romantic";
import Heritage from "./components/categories/Heritage";
import CulturalTours from "./components/categories/CulturalTours";
import Profile from "./components/Profile";


function App() {
  return (
    <Router>
      {/* ✅ Navbar always visible */}
      <Navbar />

      {/* ✅ Main routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/destinations" element={<AllDestinations />} />
        <Route path="/destination/:name" element={<Destination />} />
        <Route path="/smartplanner" element={<SmartPlanner />} />
        <Route path="/mytrips" element={<MyTrips />} />
        <Route path="/login" element={<Login />} />
    <Route path="/profile" element={<Profile />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/category/beaches" element={<Beaches />} />
      <Route path="/category/beaches" element={<Beaches />} />
<Route path="/category/mountains" element={<Mountains />} />
<Route path="/category/adventure" element={<Adventure />} />
<Route path="/category/city-tours" element={<CityTours />} />
<Route path="/category/wildlife" element={<Wildlife />} />
<Route path="/category/romantic" element={<Romantic />} />
<Route path="/category/heritage" element={<Heritage />} />
<Route path="/category/cultural-tours" element={<CulturalTours />} />


        {/* ✅ Fallback route */}
        <Route
          path="*"
          element={
            <div
              style={{
                paddingTop: "120px",
                textAlign: "center",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              <h2>404 — Page Not Found</h2>
              <p>Sorry, the page you’re looking for doesn’t exist.</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
