
import { Compass, MapPin, Heart, Users } from "lucide-react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <p>WELCOME TO WANDERWAY</p>
        <h1>Explore India, Create Memories</h1>
        <span>
          Every journey tells a story. Let us help you discover yours.
        </span>
      </section>

      <section className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1477587458883-47145ed94245?w=900"
            alt="Beautiful Indian architecture"
          />
        </div>

        <div className="about-text">
          <p className="about-label">WHO WE ARE</p>
          <h2>Discover the Beauty of Incredible India</h2>
          <p>
            WanderWay is a travel platform created for people who love
            exploring new places, experiencing different cultures and
            creating unforgettable memories.
          </p>
          <p>
            From the royal palaces of Rajasthan to the beautiful beaches
            of Goa and the peaceful mountains of Himachal Pradesh, we
            help travelers discover amazing destinations across India.
          </p>
          <p>
            Our goal is to make travel planning simple, enjoyable and
            accessible for everyone.
          </p>
        </div>
      </section>

      <section className="about-features">
        <h2>Why Choose WanderWay?</h2>
        <p className="features-subtitle">
          Making every travel experience special.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <Compass size={36} />
            <h3>Explore More</h3>
            <p>Discover beautiful destinations across India.</p>
          </div>

          <div className="feature-card">
            <Heart size={36} />
            <h3>Memorable Trips</h3>
            <p>Find experiences worth remembering forever.</p>
          </div>

          <div className="feature-card">
            <Users size={36} />
            <h3>For Everyone</h3>
            <p>Travel ideas for families, friends and solo travelers.</p>
          </div>

          <div className="feature-card">
            <MapPin size={36} />
            <h3>Discover India</h3>
            <p>Explore culture, nature, adventure and heritage.</p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Your Next Adventure Starts Here!</h2>
        <p>Explore amazing destinations and plan your next journey.</p>
        <a href="/destinations">Explore Destinations</a>
      </section>

    </div>
  );
}

export default About;
