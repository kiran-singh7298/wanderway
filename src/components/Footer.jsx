
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>
            Wander<span>Way</span>
          </h2>

          <p>
            Discover the beauty of India with us.
            Explore amazing destinations and create unforgettable memories.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Information</h3>

          <p>📍 India</p>
          <p>✉️ hello@wanderway.com</p>
          <p>📞 +91 98765 43210</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              Facebook
            </a>

            <a href="https://www.twitter.com/" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} WanderWay. All Rights Reserved.
        </p>

        <p>Made with ❤️ for travel lovers</p>
      </div>
    </footer>
  );
}

export default Footer;
