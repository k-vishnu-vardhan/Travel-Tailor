import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "Guest User",
    email: "guest@example.com",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  });

  useEffect(() => {
    // ✅ Load user info only if it exists in localStorage
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img src={user.image} alt="Profile" className="profile-avatar" />
        <h2>{user.name}</h2>
        <p>{user.email}</p>

        <div className="profile-actions">
          <button onClick={() => navigate("/mytrips")}>📋 My Trips</button>
          <button onClick={() => navigate("/smartplanner")}>🧭 Plan Trip</button>
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
