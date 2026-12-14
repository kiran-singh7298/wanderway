import { Link } from "react-router-dom";

import {
  Mountain,
  Plane,
  Compass,
  MapPin,
  Mail,
  ArrowUpRight,
  ArrowUp,
  Heart
} from "lucide-react";

import "./Footer.css";

function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="ww-footer">

      {/* TOP FOOTER SECTION */}

      <div className="ww-footer-top">

        <div className="ww-footer-top-content">

          <span>
            <Compass size={18} />
            THE WORLD IS WAITING
          </span>

          <h2>
            Life is a journey.
            <br />
            <em>Make it a beautiful one.</em>
          </h2>

        </div>

        <Link
          to="/destinations"
          className="ww-footer-explore"
        >
          Explore Incredible India
          <ArrowUpRight size={20} />
        </Link>

      </div>

      {/* MAIN FOOTER */}

      <div className="ww-footer-container">

        {/* BRAND SECTION */}

        <div className="ww-footer-about">

          <Link to="/" className="ww-footer-brand">

            <div className="ww-footer-logo">

              <Mountain size={37} strokeWidth={1.6} />

              <Plane
                size={18}
                className="ww-footer-plane"
              />

            </div>

            <div className="ww-footer-brand-name">

              <strong>WanderWay</strong>

              <small>EXPLORE INCREDIBLE INDIA</small>

            </div>

          </Link>

          <p>
            Discover the extraordinary beauty of India.
            From peaceful mountains to vibrant cities,
            find meaningful experiences and create
            memories that stay with you forever.
          </p>

          <div className="ww-footer-tagline">

            <Heart size={16} />

            <span>Made for curious souls.</span>

          </div>

        </div>

        {/* EXPLORE LINKS */}

        <div className="ww-footer-links">

          <h3>Explore</h3>

          <Link to="/">Home</Link>

          <Link to="/destinations">Destinations</Link>

          <Link to="/packages">Travel Packages</Link>

          <Link to="/about">Our Story</Link>

          <Link to="/contact">Contact Us</Link>

        </div>

        {/* ACCOUNT LINKS */}

        <div className="ww-footer-links">

          <h3>Your Journey</h3>

          <Link to="/booking">Book a Trip</Link>

          <Link to="/my-bookings">My Bookings</Link>

          <Link to="/wishlist">My Wishlist</Link>

          <Link to="/login">Sign In</Link>

          <Link to="/register">Create Account</Link>

        </div>

        {/* CONTACT INFORMATION */}

        <div className="ww-footer-contact">

          <h3>Get in Touch</h3>

          <div className="ww-footer-contact-item">

            <MapPin size={20} />

            <div>
              <small>Our Location</small>
              <p>India</p>
            </div>

          </div>

          <div className="ww-footer-contact-item">

            <Mail size={20} />

            <div>
              <small>Travel Enquiries</small>

              <Link to="/contact">
                Contact WanderWay
              </Link>

            </div>

          </div>

          <p className="ww-footer-contact-note">
            Have a question about your next journey?
            We would love to hear from you.
          </p>

          <Link
            to="/contact"
            className="ww-footer-contact-link"
          >
            Say Hello
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>

      {/* FOOTER BOTTOM */}

      <div className="ww-footer-bottom">

        <p>
          © {new Date().getFullYear()} WanderWay.
          All rights reserved.
        </p>

        <p className="ww-footer-love">

          Crafted with

          <Heart size={15} fill="currentColor" />

          for travel lovers.

        </p>

        <button
          type="button"
          className="ww-footer-back-top"
          onClick={scrollToTop}
        >
          Back to Top
          <ArrowUp size={17} />
        </button>

      </div>

    </footer>
  );
}

export default Footer;