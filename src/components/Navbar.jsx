import  { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Left: Logo + Title */}
      <div className="nav-left" onClick={() => navigate("/")}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
          alt="Travel Logo"
          className="nav-logo"
        />
        <span className="nav-title">TravelTailor</span>
      </div>

      {/* Center: Navigation Links */}
      <div className="nav-links">
        <Link to="/dashboard" className="nav-link">
          Home
        </Link>
        <Link to="/destinations" className="nav-link">
          Destinations
        </Link>
        <Link to="/smartplanner" className="nav-link">
          Plan Trip
        </Link>
        <Link to="/mytrips" className="nav-link">
          My Trips
        </Link>
      </div>

      {/* Right: Profile */}
      <div className="nav-profile">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Profile"
          className="profile-img"
          onClick={() => setMenuOpen(!menuOpen)}
        />

        {menuOpen && (
          <div className="profile-menu">
            <button onClick={() => navigate("/profile")}>👤 Profile</button>
            <button onClick={() => navigate("/settings")}>⚙️ Settings</button>
            <button onClick={handleLogout}>🚪 Logout</button>
          </div>
        )}  
      </div>
    </nav>
  );
};

export default Navbar;
