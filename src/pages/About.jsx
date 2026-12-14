import { Link } from "react-router-dom";
import {
  Compass,
  MapPin,
  Heart,
  Users,
  ArrowUpRight,
  Target,
  Eye,
  Mountain,
  Globe
} from "lucide-react";

import "./About.css";

function About() {
  return (
    <main className="ww-about">

      {/* HERO SECTION */}

      <section className="ww-about-hero">

        <div className="ww-about-hero-content">

          <span className="ww-about-eyebrow">
            <Compass size={18} />
            THE STORY BEHIND WANDERWAY
          </span>

          <h1>
            More than places.
            <br />
            <em>More than journeys.</em>
          </h1>

          <p>
            We believe travel is about discovering the world,
            connecting with cultures and creating memories
            that stay with you forever.
          </p>

          <a href="#our-story" className="ww-about-hero-button">
            Discover Our Story
            <ArrowUpRight size={19} />
          </a>

        </div>

      </section>

      {/* OUR STORY */}

      <section className="ww-about-story" id="our-story">

        <div className="ww-about-story-image">

          <img
            src="https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200"
            alt="Beautiful Indian heritage architecture"
            loading="lazy"
          />

          <div className="ww-about-image-note">
            <MapPin size={20} />
            <div>
              <strong>Incredible India</strong>
              <span>A land of endless discoveries</span>
            </div>
          </div>

        </div>

        <div className="ww-about-story-text">

          <span className="ww-about-label">
            WHO WE ARE
          </span>

          <h2>
            Born from a love
            <br />
            <em>for exploration.</em>
          </h2>

          <p>
            WanderWay is a travel platform created for curious
            minds, adventurous souls and everyone who dreams
            of discovering something new.
          </p>

          <p>
            From the magnificent palaces of Rajasthan to the
            peaceful backwaters of Kerala, the golden beaches
            of Goa and the breathtaking Himalayan mountains,
            India offers an extraordinary world of experiences.
          </p>

          <p>
            Our purpose is simple: to bring these incredible
            destinations closer to you and make travel planning
            enjoyable, accessible and inspiring.
          </p>

          <Link
            to="/destinations"
            className="ww-about-story-link"
          >
            Explore Incredible India
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </section>

      {/* PHILOSOPHY */}

      <section className="ww-about-philosophy">

        <Compass size={40} />

        <span>WHAT WE BELIEVE</span>

        <h2>
          Travel is not just about where you go.
          <br />
          It's about what you discover along the way.
        </h2>

        <p>
          Explore with curiosity. Travel with purpose.
          Return with stories.
        </p>

      </section>

      {/* MISSION AND VISION */}

      <section className="ww-about-purpose">

        <div className="ww-about-section-heading">

          <span>OUR PURPOSE</span>

          <h2>Driven by a love for travel.</h2>

          <p>
            Making meaningful journeys more accessible.
          </p>

        </div>

        <div className="ww-purpose-grid">

          <article className="ww-purpose-card">

            <div className="ww-purpose-icon">
              <Target size={32} />
            </div>

            <span>01 — OUR MISSION</span>

            <h3>Make travel simpler.</h3>

            <p>
              To help travellers discover incredible
              destinations, explore thoughtfully curated
              packages and plan memorable journeys through
              a simple and user-friendly platform.
            </p>

          </article>

          <article className="ww-purpose-card">

            <div className="ww-purpose-icon">
              <Eye size={32} />
            </div>

            <span>02 — OUR VISION</span>

            <h3>Inspire more exploration.</h3>

            <p>
              To build a travel platform that encourages
              people to explore India's diverse landscapes,
              appreciate its rich cultural heritage and
              create meaningful travel experiences.
            </p>

          </article>

        </div>

      </section>

      {/* WHY CHOOSE WANDERWAY */}

      <section className="ww-about-values">

        <div className="ww-about-section-heading">

          <span>THE WANDERWAY DIFFERENCE</span>

          <h2>Travel your own way.</h2>

          <p>
            Because every traveller deserves a journey
            that feels personal.
          </p>

        </div>

        <div className="ww-about-values-grid">

          <article className="ww-about-value">

            <div className="ww-about-value-icon">
              <Compass size={30} />
            </div>

            <h3>Explore More</h3>

            <p>
              Discover extraordinary destinations and
              find inspiration for your next adventure.
            </p>

          </article>

          <article className="ww-about-value">

            <div className="ww-about-value-icon">
              <Heart size={30} />
            </div>

            <h3>Meaningful Memories</h3>

            <p>
              Find experiences that turn ordinary holidays
              into unforgettable stories.
            </p>

          </article>

          <article className="ww-about-value">

            <div className="ww-about-value-icon">
              <Users size={30} />
            </div>

            <h3>Travel for Everyone</h3>

            <p>
              Explore travel ideas for families, friends,
              couples and independent travellers.
            </p>

          </article>

          <article className="ww-about-value">

            <div className="ww-about-value-icon">
              <Globe size={30} />
            </div>

            <h3>Celebrate India</h3>

            <p>
              Experience India's remarkable culture,
              natural beauty, traditions and heritage.
            </p>

          </article>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="ww-about-cta">

        <Mountain size={42} />

        <span>THE JOURNEY IS YOURS</span>

        <h2>
          Beautiful places.
          <br />
          Endless possibilities.
        </h2>

        <p>
          Your next adventure is waiting to be discovered.
          Where will WanderWay take you?
        </p>

        <div className="ww-about-cta-buttons">

          <Link
            to="/destinations"
            className="ww-about-primary-button"
          >
            Explore Destinations
            <ArrowUpRight size={18} />
          </Link>

          <Link
            to="/packages"
            className="ww-about-secondary-button"
          >
            View Travel Packages
          </Link>

        </div>

      </section>

    </main>
  );
}

export default About;