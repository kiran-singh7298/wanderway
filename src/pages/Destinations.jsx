import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  Star,
  Heart,
  Search,
  ArrowUpRight,
  Compass,
  Clock,
  Mountain,
  Landmark,
  Waves,
  Trees,
  X
} from "lucide-react";

import destinationImages from "../data/destinations";
import "./Destinations.css";

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/destinations"
        );

        const formattedDestinations =
          response.data.destinations.map((place) => {
            const oldPlace = destinationImages.find(
              (item) => item.name === place.name
            );

            return {
              id: Number(place.destination_id),
              name: place.name,
              state: place.state,
              category: place.category,
              description: place.description,
              price: Number(place.price),
              duration: place.duration,
              rating: Number(place.rating),
              image: place.image_url || oldPlace?.image || ""
            };
          });

        setDestinations(formattedDestinations);

        const token = localStorage.getItem("wanderway-token");

        if (token) {
          try {
            const wishlistResponse = await axios.get(
              "http://localhost:5000/api/wishlist",
              {
                headers: {
                  Authorization: `Bearer ${token}`
                }
              }
            );

            setWishlist(
              wishlistResponse.data.wishlist.map(
                (item) => Number(item.destination_id)
              )
            );
          } catch (err) {
            console.error("Unable to load wishlist:", err);
          }
        }
      } catch (err) {
        console.error("Error fetching destinations:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load destinations. Please check the backend server."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categories = [
    { name: "All", icon: Compass },
    { name: "Heritage", icon: Landmark },
    { name: "Adventure", icon: Mountain },
    { name: "Beach", icon: Waves },
    { name: "Nature", icon: Trees }
  ];

  const filteredDestinations = destinations.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.state.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || place.category === category;

    return matchesSearch && matchesCategory;
  });

  const toggleWishlist = async (id) => {
    const token = localStorage.getItem("wanderway-token");

    if (!token) {
      alert("Please login to use your wishlist.");
      return;
    }

    if (wishlistLoading) return;

    setWishlistLoading(true);

    try {
      if (wishlist.includes(id)) {
        await axios.delete(
          `http://localhost:5000/api/wishlist/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setWishlist((previous) =>
          previous.filter((item) => item !== id)
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/wishlist",
          {
            destination_id: id
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setWishlist((previous) => [...previous, id]);
      }
    } catch (err) {
      console.error("Wishlist error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to update wishlist. Please try again."
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <main className="ww-destinations">

      {/* HERO SECTION */}

      <section className="ww-destination-hero">

        <div className="ww-destination-hero-content">

          <span className="ww-destination-eyebrow">
            <Compass size={17} />
            THE WORLD IS WAITING
          </span>

          <h1>
            Somewhere beautiful
            <br />
            <em>is calling.</em>
          </h1>

          <p>
            From peaceful mountains to golden deserts,
            discover the extraordinary beauty of India.
          </p>

          <a
            href="#explore-destinations"
            className="ww-explore-link"
          >
            Discover destinations
            <ArrowUpRight size={19} />
          </a>

        </div>

        <div className="ww-hero-caption">
          <MapPin size={16} />
          Incredible India
        </div>

      </section>

      {/* DESTINATION COLLECTION */}

      <section
        className="ww-destination-content"
        id="explore-destinations"
      >

        <div className="ww-destination-heading">

          <div>
            <span className="ww-section-label">
              YOUR NEXT CHAPTER
            </span>

            <h2>Find your kind of escape.</h2>

            <p>
              Beautiful places, unforgettable experiences
              and journeys worth remembering.
            </p>
          </div>

          <div className="ww-destination-search">

            <Search size={20} />

            <input
              type="text"
              placeholder="Search city or state..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}

          </div>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="ww-category-filters">

          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={
                  category === item.name ? "active" : ""
                }
                onClick={() => setCategory(item.name)}
                aria-pressed={category === item.name}
              >
                <Icon size={19} />
                {item.name === "All"
                  ? "All Destinations"
                  : item.name}
              </button>
            );
          })}

        </div>

        {/* DESTINATION RESULTS */}

        {loading ? (
          <div className="ww-empty-state">
            <Compass size={36} />
            <h3>Finding beautiful places...</h3>
            <p>Please wait a moment.</p>
          </div>
        ) : error ? (
          <div className="ww-empty-state">
            <h3>Something went wrong!</h3>
            <p>{error}</p>
          </div>
        ) : (
          <>

            <div className="ww-results-heading">

              <p>
                <strong>{filteredDestinations.length}</strong>
                {" "}destinations to discover
              </p>

              <span>CURATED FOR CURIOUS TRAVELLERS</span>

            </div>

            <div className="ww-destination-grid">

              {filteredDestinations.map((place) => (
                <article
                  className="ww-destination-card"
                  key={place.id}
                >

                  <div className="ww-card-image">

                    <img
                      src={place.image}
                      alt={place.name}
                      loading="lazy"
                    />

                    <span className="ww-category-tag">
                      {place.category}
                    </span>

                    <button
                      className={`ww-wishlist-button ${
                        wishlist.includes(place.id)
                          ? "liked"
                          : ""
                      }`}
                      onClick={() => toggleWishlist(place.id)}
                      disabled={wishlistLoading}
                      aria-label={
                        wishlist.includes(place.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      <Heart
                        size={21}
                        fill={
                          wishlist.includes(place.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    <div className="ww-card-image-caption">

                      <span>
                        <MapPin size={15} />
                        {place.state}
                      </span>

                      <h3>{place.name}</h3>

                    </div>

                  </div>

                  <div className="ww-card-details">

                    <div className="ww-card-meta">

                      <span>
                        <Clock size={16} />
                        {place.duration}
                      </span>

                      <span className="ww-card-rating">
                        <Star size={16} fill="currentColor" />
                        {place.rating}
                      </span>

                    </div>

                    <p className="ww-card-description">
                      {place.description}
                    </p>

                    <div className="ww-card-bottom">

                      <div className="ww-card-price">
                        <small>Starting from</small>

                        <strong>
                          ₹{place.price.toLocaleString("en-IN")}
                        </strong>
                      </div>

                      <Link
                        to="/booking"
                        state={{ destination: place.name }}
                        className="ww-card-book"
                      >
                        Book Trip
                        <ArrowUpRight size={18} />
                      </Link>

                    </div>

                  </div>

                </article>
              ))}

            </div>

            {filteredDestinations.length === 0 && (
              <div className="ww-empty-state">

                <Compass size={42} />

                <h3>No destinations found.</h3>

                <p>
                  Try a different city or explore another category.
                </p>

                <button onClick={clearFilters}>
                  Clear Filters
                </button>

              </div>
            )}

          </>
        )}

      </section>

      {/* BOTTOM CTA */}

      <section className="ww-destination-cta">

        <Compass size={40} />

        <span>MAKE MEMORIES, NOT JUST PLANS</span>

        <h2>Every journey begins somewhere.</h2>

        <p>
          Find an experience that speaks to your adventurous soul.
        </p>

        <Link to="/packages">
          Explore Travel Packages
          <ArrowUpRight size={19} />
        </Link>

      </section>

    </main>
  );
}

export default Destinations;