import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
  Heart,
  MapPin,
  Compass,
  ArrowUpRight,
  Trash2,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  Clock,
  Star,
  X
} from "lucide-react";

import destinationImages from "../data/destinations";
import "./Wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);
  const [notification, setNotification] = useState(null);

  // FETCH WISHLIST

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = localStorage.getItem("wanderway-token");

      if (!token) {
        setError("Please login to view your wishlist.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          "http://localhost:5000/api/wishlist",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const formattedWishlist = (
          response.data.wishlist || []
        ).map((place) => {
          const oldPlace = destinationImages.find(
            (item) => item.name === place.name
          );

          return {
            ...place,
            id: Number(place.destination_id),

            price:
              place.price !== null &&
              place.price !== undefined &&
              place.price !== ""
                ? Number(place.price)
                : null,

            image:
              place.image_url ||
              oldPlace?.image ||
              ""
          };
        });

        setWishlist(formattedWishlist);

      } catch (err) {
        console.error("Wishlist error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load your wishlist."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  // REMOVE DESTINATION

  const removeFromWishlist = async (id) => {
    if (removingId !== null) return;

    const token = localStorage.getItem("wanderway-token");

    if (!token) {
      setNotification({
        type: "error",
        message: "Please login again."
      });
      return;
    }

    setRemovingId(id);
    setNotification(null);

    try {
      await axios.delete(
        `http://localhost:5000/api/wishlist/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setWishlist((previous) =>
        previous.filter((item) => item.id !== id)
      );

      setNotification({
        type: "success",
        message: "Destination removed from your wishlist."
      });

    } catch (err) {
      console.error("Remove wishlist error:", err);

      setNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "Unable to remove destination."
      });

    } finally {
      setRemovingId(null);
    }
  };

  return (
    <main className="ww-wishlist">

      {/* HERO SECTION */}

      <section className="ww-wishlist-hero">

        <div className="ww-wishlist-hero-content">

          <span className="ww-wishlist-eyebrow">
            <Heart size={18} />
            A COLLECTION OF DREAMS
          </span>

          <h1>
            Places you love.
            <br />
            <em>Journeys to come.</em>
          </h1>

          <p>
            Keep your favourite destinations close
            and turn your travel dreams into beautiful memories.
          </p>

          <Link to="/destinations">
            Discover More Destinations
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

      {/* MAIN CONTENT */}

      <section className="ww-wishlist-content">

        {loading ? (

          <div className="ww-wishlist-empty">

            <LoaderCircle
              size={45}
              className="ww-wishlist-spinner"
            />

            <h2>Finding your favourites...</h2>

            <p>Please wait while we load your wishlist.</p>

          </div>

        ) : error ? (

          <div className="ww-wishlist-empty">

            <AlertCircle size={45} />

            <h2>Unable to view your wishlist</h2>

            <p>{error}</p>

            <Link to="/login">
              Sign In
              <ArrowUpRight size={18} />
            </Link>

          </div>

        ) : (

          <>

            {/* SECTION HEADING */}

            <div className="ww-wishlist-heading">

              <div>

                <span>YOUR PERSONAL TRAVEL COLLECTION</span>

                <h2>My Wishlist</h2>

                <p>
                  A little inspiration for your next adventure.
                </p>

              </div>

              <div className="ww-wishlist-count">

                <Heart size={25} />

                <div>

                  <strong>{wishlist.length}</strong>

                  <span>
                    Saved {wishlist.length === 1
                      ? "destination"
                      : "destinations"}
                  </span>

                </div>

              </div>

            </div>

            {/* NOTIFICATION */}

            {notification && (

              <div
                className={`ww-wishlist-notification ${notification.type}`}
                role={
                  notification.type === "error"
                    ? "alert"
                    : "status"
                }
              >

                {notification.type === "success" ? (
                  <CheckCircle size={22} />
                ) : (
                  <AlertCircle size={22} />
                )}

                <span>{notification.message}</span>

                <button
                  type="button"
                  onClick={() => setNotification(null)}
                  aria-label="Dismiss notification"
                >
                  <X size={19} />
                </button>

              </div>

            )}

            {/* EMPTY WISHLIST */}

            {wishlist.length === 0 ? (

              <div className="ww-wishlist-empty">

                <div className="ww-empty-heart">
                  <Heart size={45} />
                </div>

                <h2>Every dream begins somewhere.</h2>

                <p>
                  Your wishlist is currently empty.
                  Explore beautiful destinations and save
                  the places you would love to visit.
                </p>

                <Link to="/destinations">
                  Explore Destinations
                  <ArrowUpRight size={18} />
                </Link>

              </div>

            ) : (

              /* DESTINATION CARDS */

              <div className="ww-wishlist-grid">

                {wishlist.map((place) => (

                  <article
                    className="ww-wishlist-card"
                    key={place.id}
                  >

                    {/* DESTINATION IMAGE */}

                    <div className="ww-wishlist-image">

                      {place.image ? (

                        <img
                          src={place.image}
                          alt={place.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />

                      ) : null}

                      <div className="ww-wishlist-image-overlay" />

                      {place.category && (

                        <span className="ww-wishlist-category">
                          {place.category}
                        </span>

                      )}

                      <div className="ww-wishlist-heart">
                        <Heart size={20} fill="currentColor" />
                      </div>

                      <div className="ww-wishlist-image-caption">

                        {place.state && (
                          <p>
                            <MapPin size={15} />
                            {place.state}
                          </p>
                        )}

                        <h3>{place.name}</h3>

                      </div>

                    </div>

                    {/* DESTINATION DETAILS */}

                    <div className="ww-wishlist-card-content">

                      <div className="ww-wishlist-meta">

                        {place.duration && (

                          <span>
                            <Clock size={17} />
                            {place.duration}
                          </span>

                        )}

                        {place.rating && (

                          <span className="ww-wishlist-rating">
                            <Star size={17} fill="currentColor" />
                            {place.rating}
                          </span>

                        )}

                      </div>

                      {place.description && (

                        <p className="ww-wishlist-description">
                          {place.description}
                        </p>

                      )}

                      <div className="ww-wishlist-price">

                        <small>Starting from</small>

                        <strong>
                          {place.price !== null &&
                          Number.isFinite(place.price)
                            ? `₹${place.price.toLocaleString("en-IN")}`
                            : "Price unavailable"}
                        </strong>

                      </div>

                      {/* BOOKING AND REMOVE BUTTONS */}

                      <div className="ww-wishlist-actions">

                        <Link
                          to="/booking"
                          state={{
                            destination: place.name
                          }}
                        >
                          Book This Trip
                          <ArrowUpRight size={17} />
                        </Link>

                        <button
                          type="button"
                          disabled={removingId !== null}
                          onClick={() =>
                            removeFromWishlist(place.id)
                          }
                          aria-label={`Remove ${place.name} from wishlist`}
                          title="Remove from wishlist"
                        >

                          {removingId === place.id ? (

                            <LoaderCircle
                              size={20}
                              className="ww-wishlist-spinner"
                            />

                          ) : (

                            <Trash2 size={20} />

                          )}

                        </button>

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </>

        )}

      </section>

      {/* BOTTOM CTA */}

      <section className="ww-wishlist-cta">

        <Compass size={38} />

        <span>NEVER STOP EXPLORING</span>

        <h2>More places. More possibilities.</h2>

        <p>
          India is filled with extraordinary places.
          Find another destination to fall in love with.
        </p>

        <Link to="/destinations">
          Keep Exploring
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default Wishlist;