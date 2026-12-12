
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star } from "lucide-react";
import destinations from "../data/destinations";
import "./Home.css";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">✦ YOUR NEXT ADVENTURE STARTS HERE</p>
          <h1>Discover the Beauty of <span>Incredible India</span></h1>
          <p>
            Explore amazing destinations, experience new cultures
            and create memories that last forever.
          </p>
          <Link to="/destinations" className="hero-button">
            Explore Destinations <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="popular-section">
        <div className="section-heading">
          <p>EXPLORE INDIA</p>
          <h2>Popular Destinations</h2>
          <span>Find your perfect getaway.</span>
        </div>

        <div className="destination-grid">
          {destinations.slice(0, 3).map((place) => (
            <div className="destination-card" key={place.id}>
              <img src={place.image} alt={place.name} />
              <div className="destination-info">
                <p><MapPin size={15} /> {place.state}</p>
                <h3>{place.name}</h3>
                <div className="card-bottom">
                  <span><Star size={15} fill="orange" /> {place.rating}</span>
                  <strong>₹{place.price.toLocaleString("en-IN")}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all">
          <Link to="/destinations">View All Destinations <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
