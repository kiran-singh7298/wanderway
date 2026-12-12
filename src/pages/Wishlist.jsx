
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Heart } from "lucide-react";
import destinationImages from "../data/destinations";
import "./Wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch wishlist from MySQL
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

        const formattedWishlist = response.data.wishlist.map((place) => {
          const oldPlace = destinationImages.find(
            (item) => item.name === place.name
          );

          return {
            ...place,
            id: Number(place.destination_id),
            price: Number(place.price),
            image: oldPlace?.image || ""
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

  // Remove destination from MySQL wishlist
  const removeFromWishlist = async (id) => {
    const token = localStorage.getItem("wanderway-token");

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
    } catch (err) {
      console.error("Remove wishlist error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to remove destination."
      );
    }
  };

  if (loading) {
    return (
      <div className="wishlist-page">
        <p>Loading your wishlist...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="wishlist-page">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>{error}</p>
          <Link to="/login">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">

      <div className="wishlist-header">
        <h1>My Wishlist</h1>
        <p>Your favourite travel destinations in one place.</p>
      </div>

      <div className="wishlist-container">

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <Heart size={45} />
            <h2>Your wishlist is empty!</h2>
            <p>Explore destinations and save your favourites.</p>
            <Link to="/destinations">Explore Destinations</Link>
          </div>
        ) : (
          <div className="wishlist-grid">

            {wishlist.map((place) => (
              <div className="wishlist-card" key={place.id}>

                <img src={place.image} alt={place.name} />

                <div className="wishlist-card-content">

                  <h2>{place.name}</h2>
                  <p>{place.state}</p>
                  <p>₹{place.price.toLocaleString("en-IN")}</p>

                  <div className="wishlist-actions">

                    <Link
                      to="/booking"
                      state={{ destination: place.name }}
                    >
                      Book Now
                    </Link>

                    <button
                      onClick={() => removeFromWishlist(place.id)}
                    >
                      Remove
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Wishlist;
