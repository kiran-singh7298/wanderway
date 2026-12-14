import { Link } from "react-router-dom";
import {
  CheckCircle,
  ArrowUpRight,
  Clock,
  MapPin,
  Compass,
  Luggage,
  ShieldCheck,
  CalendarDays,
  Headphones
} from "lucide-react";

import "./Packages.css";

const packages = [
  {
    id: 1,
    name: "Royal Rajasthan Tour",
    location: "Jaipur & Udaipur",
    price: 11999,
    duration: "5 Days / 4 Nights",
    category: "Heritage Escape",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1000",
    description: "Explore royal palaces, forts and beautiful lakes.",
    features: ["Hotel Stay", "Sightseeing", "Breakfast"]
  },
  {
    id: 2,
    name: "Himalayan Adventure",
    location: "Manali",
    price: 14999,
    duration: "6 Days / 5 Nights",
    category: "Mountain Adventure",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1000",
    description: "Experience mountains, adventure and beautiful valleys.",
    features: ["Hotel Stay", "Adventure Activities", "Transport"]
  },
  {
    id: 3,
    name: "Goa Beach Holiday",
    location: "Goa",
    price: 9999,
    duration: "4 Days / 3 Nights",
    category: "Coastal Retreat",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1000",
    description: "Enjoy beaches, sunsets and a relaxing holiday.",
    features: ["Hotel Stay", "Breakfast", "Local Sightseeing"]
  },
  {
    id: 4,
    name: "Kerala Nature Escape",
    location: "Kerala",
    price: 16999,
    duration: "5 Days / 4 Nights",
    category: "Nature Retreat",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1000",
    description: "Discover peaceful backwaters and green landscapes.",
    features: ["Hotel Stay", "Houseboat Experience", "Breakfast"]
  }
];

function Packages() {
  return (
    <main className="ww-packages">

      {/* HERO SECTION */}

      <section className="ww-package-hero">

        <div className="ww-package-hero-content">

          <span className="ww-package-eyebrow">
            <Luggage size={18} />
            THOUGHTFULLY CURATED JOURNEYS
          </span>

          <h1>
            Less planning.
            <br />
            <em>More exploring.</em>
          </h1>

          <p>
            Discover extraordinary experiences with carefully
            crafted travel packages across incredible India.
          </p>

          <a
            href="#travel-packages"
            className="ww-package-explore"
          >
            Explore our packages
            <ArrowUpRight size={19} />
          </a>

        </div>

        <div className="ww-package-hero-caption">
          <Compass size={18} />
          JOURNEYS WORTH TAKING
        </div>

      </section>

      {/* PACKAGE COLLECTION */}

      <section
        className="ww-package-content"
        id="travel-packages"
      >

        <div className="ww-package-heading">

          <div>
            <span className="ww-package-label">
              THE WANDERWAY COLLECTION
            </span>

            <h2>Extraordinary escapes.</h2>

            <p>
              Whether you seek adventure, relaxation or culture,
              find a journey that feels like you.
            </p>
          </div>

          <div className="ww-package-count">
            <strong>
              {String(packages.length).padStart(2, "0")}
            </strong>

            <span>Curated experiences</span>
          </div>

        </div>

        {/* PACKAGE CARDS */}

        <div className="ww-package-grid">

          {packages.map((item, index) => (
            <article
              className="ww-package-card"
              key={item.id}
            >

              <div className="ww-package-image">

                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />

                <span className="ww-package-category">
                  {item.category}
                </span>

                <span className="ww-package-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="ww-package-image-caption">

                  <span>
                    <MapPin size={16} />
                    {item.location}
                  </span>

                  <h3>{item.name}</h3>

                </div>

              </div>

              <div className="ww-package-info">

                <div className="ww-package-duration">
                  <Clock size={17} />
                  {item.duration}
                </div>

                <p className="ww-package-description">
                  {item.description}
                </p>

                <div className="ww-package-inclusions">

                  <h4>What's included</h4>

                  <div className="ww-package-features">

                    {item.features.map((feature) => (
                      <span key={feature}>
                        <CheckCircle size={17} />
                        {feature}
                      </span>
                    ))}

                  </div>

                </div>

                <div className="ww-package-bottom">

                  <div className="ww-package-price">

                    <small>Starting from</small>

                    <strong>
                      ₹{item.price.toLocaleString("en-IN")}
                    </strong>

                    <span>per person</span>

                  </div>

                  <Link
                    to="/booking"
                    state={{
                      destination: item.location,
                      packageName: item.name
                    }}
                    className="ww-package-book"
                  >
                    Book This Journey
                    <ArrowUpRight size={18} />
                  </Link>

                </div>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* TRAVEL BENEFITS */}

      <section className="ww-package-benefits">

        <div className="ww-benefits-heading">

          <span>THE WANDERWAY EXPERIENCE</span>

          <h2>Travel with peace of mind.</h2>

          <p>
            Spend less time planning and more time making memories.
          </p>

        </div>

        <div className="ww-benefits-grid">

          <article className="ww-benefit-item">

            <div className="ww-benefit-icon">
              <Compass size={29} />
            </div>

            <h3>Curated Experiences</h3>

            <p>
              Discover thoughtfully selected destinations
              and memorable activities.
            </p>

          </article>

          <article className="ww-benefit-item">

            <div className="ww-benefit-icon">
              <ShieldCheck size={29} />
            </div>

            <h3>Transparent Pricing</h3>

            <p>
              Explore package prices and inclusions
              before planning your journey.
            </p>

          </article>

          <article className="ww-benefit-item">

            <div className="ww-benefit-icon">
              <CalendarDays size={29} />
            </div>

            <h3>Easy Trip Planning</h3>

            <p>
              Choose your favourite package and
              submit your booking in a few simple steps.
            </p>

          </article>

          <article className="ww-benefit-item">

            <div className="ww-benefit-icon">
              <Headphones size={29} />
            </div>

            <h3>Travel Enquiries</h3>

            <p>
              Have questions about your journey?
              Reach out through our contact page.
            </p>

          </article>

        </div>

      </section>

      {/* BOTTOM CTA */}

      <section className="ww-package-cta">

        <span>YOUR ADVENTURE, YOUR STORY</span>

        <h2>Not sure where to go next?</h2>

        <p>
          Explore more incredible destinations and
          find inspiration for your next adventure.
        </p>

        <Link to="/destinations">
          Discover More Destinations
          <ArrowUpRight size={19} />
        </Link>

      </section>

    </main>
  );
}

export default Packages;