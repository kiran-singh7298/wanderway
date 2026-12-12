
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("wanderway-token"));

  const savedUser = localStorage.getItem("wanderway-user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("wanderway-token");
    localStorage.removeItem("wanderway-user");
    closeMenu();
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo" onClick={closeMenu}>
        <span className="logo-icon">◉</span>
        WanderWay
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/destinations" onClick={closeMenu}>Destinations</NavLink>
        <NavLink to="/packages" onClick={closeMenu}>Packages</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

        {isLoggedIn && (
          <>
            <NavLink to="/my-bookings" onClick={closeMenu}>
              My Bookings
            </NavLink>

            <NavLink to="/wishlist" onClick={closeMenu}>
              My Wishlist
            </NavLink>
          </>
        )}

        <Link
          to="/booking"
          className="mobile-booking-link"
          onClick={closeMenu}
        >
          Book a Trip
        </Link>

        {!isLoggedIn ? (
          <>
            <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
            <NavLink to="/register" onClick={closeMenu}>Register</NavLink>
          </>
        ) : (
          <>
            <span className="welcome-user">
              Hi, {user?.fullName || "User"}
            </span>

            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>

      <Link to="/booking" className="nav-button">
        Book a Trip
      </Link>

    </nav>
  );
}

export default Navbar;
