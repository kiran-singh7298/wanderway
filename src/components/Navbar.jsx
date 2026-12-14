
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Mountain,
  Plane,
  UserRound,
  Menu,
  X,
  ChevronDown
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("wanderway-token"));

  const savedUser = localStorage.getItem("wanderway-user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("wanderway-token");
    localStorage.removeItem("wanderway-user");
    closeMenu();
    navigate("/login");
  };

  return (
    <header className="wander-navbar">

      {/* BRAND LOGO */}
      <Link to="/" className="wander-brand" onClick={closeMenu}>
        <span className="brand-symbol">
          <Mountain size={29} strokeWidth={2.2} />
          <Plane className="brand-plane" size={15} />
        </span>

        <span className="brand-name">
          Wander<span>Way</span>
          <small>TRAVEL • EXPLORE • DISCOVER</small>
        </span>
      </Link>

      {/* MOBILE MENU */}
      <button
        className="wander-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      {/* NAVIGATION */}
      <div className={`wander-nav-content ${menuOpen ? "wander-nav-open" : ""}`}>

        <nav className="wander-nav-links">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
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
        </nav>

        <div className="wander-account">

          {isLoggedIn ? (
            <>
              <div className="wander-user">
                <span className="user-icon">
                  <UserRound size={19} />
                </span>

                <span>Hi, {user?.fullName || "Traveller"}</span>
                <ChevronDown size={15} />
              </div>

              <button
                className="wander-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/register" onClick={closeMenu}>Register</Link>
            </>
          )}

          <Link
            to="/booking"
            className="wander-book-button"
            onClick={closeMenu}
          >
            <Plane size={18} />
            Book a Trip
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
