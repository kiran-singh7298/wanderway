
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star } from "lucide-react";
import destinations from "../data/destinations";
import "./Home.css";

function Home() {
  return (
    <main className="wander-home">

      {/* HERO SECTION */}
      <section className="wander-hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-tag">
            THE JOURNEY BEGINS HERE
          </span>

          <h1>
            Find your way
            <br />
            <em>to wonder.</em>
          </h1>

          <p>
            From royal palaces to peaceful mountains,
            discover the stories and beauty of India.
          </p>

          <Link to="/destinations" className="hero-button">
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-bottom">
          <span>EXPLORE • EXPERIENCE • REMEMBER</span>
          <span>01 — INCREDIBLE INDIA</span>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="wander-intro">
        <div>
          <span className="eyebrow">A WORLD TO DISCOVER</span>
          <h2>
            Every place has
            <br />
            a story to <em>tell.</em>
          </h2>
        </div>

        <p>
          Travel beyond the ordinary. Discover beautiful
          landscapes, rich traditions and unforgettable
          experiences across India.
        </p>
      </section>

      {/* DESTINATIONS */}
      <section className="wander-popular">
        <div className="popular-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Places worth <em>exploring.</em></h2>
          </div>

          <Link to="/destinations" className="all-link">
            Discover all places <ArrowRight size={17} />
          </Link>
        </div>

        <div className="wander-grid">
          {destinations.slice(0, 3).map((place, index) => (
            <article
              className={`wander-card wander-card-${index + 1}`}
              key={place.id}
            >
              <div className="wander-image">
                <img src={place.image} alt={place.name} />

                <span className="card-number">
                  0{index + 1}
                </span>
              </div>

              <div className="wander-card-info">
                <div className="place-location">
                  <MapPin size={14} />
                  {place.state}
                </div>

                <h3>{place.name}</h3>

                <div className="wander-card-bottom">
                  <span className="place-rating">
                    <Star size={15} fill="currentColor" />
                    {place.rating}
                  </span>

                  <strong>
                    ₹{Number(place.price).toLocaleString("en-IN")}
                    <small> / person</small>
                  </strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="wander-cta">
        <span>YOUR NEXT CHAPTER AWAITS</span>
        <h2>Don't just dream it.<br /><em>Go explore it.</em></h2>
        <Link to="/destinations">
          Find your destination <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default Home;
