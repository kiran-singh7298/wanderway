
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { MapPin, Star, Heart, Search } from "lucide-react";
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

  // Fetch destinations and logged-in user's wishlist
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/destinations"
        );

        const formattedDestinations = response.data.destinations.map(
          (place) => {
            const oldPlace = destinationImages.find(
              (item) => item.name === place.name
            );

            return {
              id: place.destination_id,
              name: place.name,
              state: place.state,
              category: place.category,
              description: place.description,
              price: Number(place.price),
              duration: place.duration,
              rating: Number(place.rating),
              image: place.image_url || oldPlace?.image || ""
            };
          }
        );

        setDestinations(formattedDestinations);

        const token = localStorage.getItem("wanderway-token");

        if (token) {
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
        }
      } catch (err) {
        console.error("Error fetching data:", err);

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
    "All",
    "Heritage",
    "Adventure",
    "Beach",
    "Nature"
  ];

  const filteredDestinations = destinations.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.state.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || place.category === category;

    return matchesSearch && matchesCategory;
  });

  // Add or remove destination using MySQL APIs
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
    <main className="destinations-page">

      <section className="destination-banner">
        <p>FIND YOUR NEXT ADVENTURE</p>
        <h1>Explore Incredible India</h1>
        <span>
          Discover places that make every journey special.
        </span>
      </section>

      <section className="destination-content">

        <div className="destination-heading">
          <div>
            <h2>Explore Destinations</h2>
            <p>Choose your favourite place to travel.</p>
          </div>

          <div className="search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search city or state..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-buttons">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="result-count">Loading destinations...</p>
        ) : error ? (
          <div className="no-results">
            <h3>Something went wrong!</h3>
            <p>{error}</p>
          </div>
        ) : (
          <>
            <p className="result-count">
              Showing {filteredDestinations.length} destinations
            </p>

            <div className="destination-grid">

              {filteredDestinations.map((place) => (
                <article className="destination-card" key={place.id}>

                  <div className="destination-image">
                    <img src={place.image} alt={place.name} />

                    <button
                      className={`wishlist-button ${
                        wishlist.includes(place.id) ? "liked" : ""
                      }`}
                      onClick={() => toggleWishlist(place.id)}
                      aria-label={
                        wishlist.includes(place.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      <Heart
                        size={20}
                        fill={
                          wishlist.includes(place.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    <span className="category-tag">
                      {place.category}
                    </span>
                  </div>

                  <div className="destination-info">

                    <p className="place-location">
                      <MapPin size={15} />
                      {place.state}
                    </p>

                    <h3>{place.name}</h3>

                    <p className="place-description">
                      {place.description}
                    </p>

                    <div className="card-bottom">
                      <span>
                        <Star size={15} fill="orange" color="orange" />
                        {place.rating}
                      </span>

                      <strong>
                        ₹{place.price.toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div className="destination-actions">
                      <span>{place.duration}</span>

                      <Link
                        to="/booking"
                        state={{ destination: place.name }}
                      >
                        Book Now
                      </Link>
                    </div>

                  </div>
                </article>
              ))}

            </div>

            {filteredDestinations.length === 0 && (
              <div className="no-results">
                <h3>No destinations found!</h3>
                <p>Try another city or category.</p>

                <button onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

      </section>
    </main>
  );
}

export default Destinations;
