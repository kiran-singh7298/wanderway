
import { useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  MapPin,
  Users,
  ClipboardList,
  XCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem("wanderway-token");

      if (!token) {
        setError("Please login to view your bookings.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          "http://localhost:5000/api/bookings/my-bookings",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setBookings(response.data.bookings);
      } catch (err) {
        console.error("My bookings error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load your bookings."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Cancel a pending booking
  const cancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const token = localStorage.getItem("wanderway-token");

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        setBookings((previous) =>
          previous.map((booking) =>
            booking.booking_id === bookingId
              ? { ...booking, booking_status: "Cancelled" }
              : booking
          )
        );

        alert("Booking cancelled successfully!");
      }
    } catch (err) {
      console.error("Cancel booking error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to cancel booking."
      );
    }
  };

  if (loading) {
    return (
      <div className="my-bookings-message">
        Loading your bookings...
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-bookings-message">
        <p>{error}</p>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  return (
    <main className="my-bookings-page">

      <section className="my-bookings-header">
        <h1>My Bookings</h1>
        <p>Keep track of your upcoming travel adventures.</p>
      </section>

      <section className="my-bookings-container">

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <ClipboardList size={55} />
            <h2>No Bookings Yet</h2>
            <p>You haven't booked any trips yet. Start exploring!</p>
            <Link to="/destinations">Explore Destinations</Link>
          </div>
        ) : (
          <>
            <h2>Your Travel Bookings ({bookings.length})</h2>

            <div className="booking-cards">

              {bookings.map((booking) => (
                <article
                  className="my-booking-card"
                  key={booking.booking_id}
                >

                  <div className="my-booking-top">
                    <h3>{booking.destination}</h3>

                    <span
                      className={`booking-status ${
                        booking.booking_status === "Cancelled"
                          ? "cancelled"
                          : ""
                      }`}
                    >
                      {booking.booking_status}
                    </span>
                  </div>

                  <p className="booking-state">
                    <MapPin size={16} />
                    {booking.state}
                  </p>

                  <div className="my-booking-details">

                    <p>
                      <CalendarDays size={17} />
                      {new Date(
                        `${String(booking.travel_date).slice(0, 10)}T00:00:00`
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                      })}
                    </p>

                    <p>
                      <Users size={17} />
                      {booking.travelers} Traveler(s)
                    </p>

                  </div>

                  <div className="my-booking-bottom">
                    <span>Booking ID: #{booking.booking_id}</span>

                    <strong>
                      ₹{Number(booking.price).toLocaleString("en-IN")}
                    </strong>
                  </div>

                  {booking.booking_status === "Pending" && (
                    <button
                      className="cancel-booking-button"
                      onClick={() => cancelBooking(booking.booking_id)}
                    >
                      <XCircle size={17} />
                      Cancel Booking
                    </button>
                  )}

                </article>
              ))}

            </div>
          </>
        )}

      </section>
    </main>
  );
}

export default MyBookings;
