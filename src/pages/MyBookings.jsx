import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Users,
  ClipboardList,
  XCircle,
  Compass,
  Luggage,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  Ticket
} from "lucide-react";

import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [cancellingId, setCancellingId] = useState(null);
  const [notification, setNotification] = useState(null);

  // FETCH BOOKINGS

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

        setBookings(response.data.bookings || []);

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

  // CANCEL BOOKING

  const cancelBooking = async (bookingId) => {
    if (cancellingId !== null) return;

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const token = localStorage.getItem("wanderway-token");

    if (!token) {
      setNotification({
        type: "error",
        message: "Please login again."
      });
      return;
    }

    setCancellingId(bookingId);
    setNotification(null);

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
              ? {
                  ...booking,
                  booking_status: "Cancelled"
                }
              : booking
          )
        );

        setNotification({
          type: "success",
          message: "Your booking has been cancelled successfully."
        });
      } else {
        setNotification({
          type: "error",
          message:
            response.data.message ||
            "Unable to cancel booking."
        });
      }

    } catch (err) {
      console.error("Cancel booking error:", err);

      setNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "Unable to cancel booking. Please try again."
      });

    } finally {
      setCancellingId(null);
    }
  };

  // BOOKING STATISTICS

  const pendingBookings = bookings.filter(
    (booking) =>
      booking.booking_status?.toLowerCase() === "pending"
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) =>
      booking.booking_status?.toLowerCase() === "confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) =>
      booking.booking_status?.toLowerCase() === "cancelled"
  ).length;

  // FILTER BOOKINGS

  const filteredBookings = bookings.filter((booking) =>
    filter === "All"
      ? true
      : booking.booking_status?.toLowerCase() ===
        filter.toLowerCase()
  );

  const filters = [
    "All",
    "Pending",
    "Confirmed",
    "Cancelled"
  ];

  // FORMAT TRAVEL DATE

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const formattedDate = new Date(
      `${String(date).slice(0, 10)}T00:00:00`
    );

    if (Number.isNaN(formattedDate.getTime())) {
      return "Not specified";
    }

    return formattedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  return (
    <main className="ww-my-bookings">

      {/* HERO SECTION */}

      <section className="ww-my-bookings-hero">

        <div className="ww-my-bookings-hero-content">

          <span className="ww-my-bookings-eyebrow">
            <Luggage size={18} />
            YOUR PERSONAL TRAVEL JOURNAL
          </span>

          <h1>
            Adventures planned.
            <br />
            <em>Memories awaiting.</em>
          </h1>

          <p>
            Keep track of your travel reservations
            and prepare for your next beautiful journey.
          </p>

          <Link to="/destinations">
            Discover More Places
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

      <section className="ww-my-bookings-content">

        {/* LOADING STATE */}

        {loading ? (

          <div className="ww-bookings-empty">

            <LoaderCircle
              size={45}
              className="ww-bookings-spinner"
            />

            <h2>Preparing your travel journal...</h2>

            <p>Please wait while we load your bookings.</p>

          </div>

        ) : error ? (

          /* ERROR STATE */

          <div className="ww-bookings-empty">

            <AlertCircle size={45} />

            <h2>Unable to view bookings</h2>

            <p>{error}</p>

            <Link to="/login">
              Sign In
              <ArrowUpRight size={17} />
            </Link>

          </div>

        ) : (

          <>

            {/* PAGE HEADING */}

            <div className="ww-bookings-heading">

              <div>

                <span>YOUR TRAVEL COLLECTION</span>

                <h2>My Bookings</h2>

                <p>
                  Every reservation is the beginning
                  of a new story.
                </p>

              </div>

              <Link to="/booking">
                <Compass size={18} />
                Plan Another Trip
              </Link>

            </div>

            {/* STATISTICS */}

            <div className="ww-bookings-stats">

              <article className="ww-bookings-stat">

                <div className="ww-stat-icon">
                  <Ticket size={25} />
                </div>

                <div>
                  <span>Total Bookings</span>
                  <strong>{bookings.length}</strong>
                </div>

              </article>

              <article className="ww-bookings-stat">

                <div className="ww-stat-icon pending">
                  <Clock size={25} />
                </div>

                <div>
                  <span>Pending</span>
                  <strong>{pendingBookings}</strong>
                </div>

              </article>

              <article className="ww-bookings-stat">

                <div className="ww-stat-icon confirmed">
                  <CheckCircle size={25} />
                </div>

                <div>
                  <span>Confirmed</span>
                  <strong>{confirmedBookings}</strong>
                </div>

              </article>

              <article className="ww-bookings-stat">

                <div className="ww-stat-icon cancelled">
                  <XCircle size={25} />
                </div>

                <div>
                  <span>Cancelled</span>
                  <strong>{cancelledBookings}</strong>
                </div>

              </article>

            </div>

            {/* NOTIFICATIONS */}

            {notification && (

              <div
                className={`ww-bookings-notification ${notification.type}`}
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
                  <XCircle size={20} />
                </button>

              </div>

            )}

            {/* FILTERS */}

            <div className="ww-bookings-toolbar">

              <div className="ww-bookings-filters">

                {filters.map((item) => (

                  <button
                    type="button"
                    key={item}
                    className={
                      filter === item ? "active" : ""
                    }
                    onClick={() => setFilter(item)}
                    aria-pressed={filter === item}
                  >
                    {item}
                  </button>

                ))}

              </div>

              <span className="ww-bookings-count">
                {filteredBookings.length}{" "}
                {filteredBookings.length === 1
                  ? "booking"
                  : "bookings"}
              </span>

            </div>

            {/* EMPTY STATE */}

            {filteredBookings.length === 0 ? (

              <div className="ww-bookings-empty">

                <ClipboardList size={55} />

                <h2>
                  {bookings.length === 0
                    ? "Your adventure starts here."
                    : `No ${filter.toLowerCase()} bookings`}
                </h2>

                <p>
                  {bookings.length === 0
                    ? "You haven't booked any trips yet. Discover beautiful destinations and plan your first journey."
                    : "There are no reservations matching this filter."}
                </p>

                {bookings.length === 0 ? (

                  <Link to="/destinations">
                    Explore Destinations
                    <ArrowUpRight size={18} />
                  </Link>

                ) : (

                  <button
                    type="button"
                    onClick={() => setFilter("All")}
                  >
                    View All Bookings
                  </button>

                )}

              </div>

            ) : (

              /* BOOKING CARDS */

              <div className="ww-bookings-grid">

                {filteredBookings.map((booking) => {

                  const status =
                    booking.booking_status || "Unknown";

                  const statusClass =
                    status.toLowerCase();

                  const isCancelling =
                    cancellingId === booking.booking_id;

                  return (

                    <article
                      className="ww-reservation-card"
                      key={booking.booking_id}
                    >

                      <div className="ww-reservation-top">

                        <div className="ww-reservation-icon">
                          <Compass size={28} />
                        </div>

                        <span
                          className={`ww-reservation-status ${statusClass}`}
                        >
                          {status}
                        </span>

                      </div>

                      <span className="ww-reservation-label">
                        YOUR TRAVEL DESTINATION
                      </span>

                      <h3>{booking.destination}</h3>

                      {booking.state && (

                        <p className="ww-reservation-location">
                          <MapPin size={16} />
                          {booking.state}
                        </p>

                      )}

                      <div className="ww-reservation-details">

                        <div className="ww-reservation-detail">

                          <CalendarDays size={21} />

                          <div>
                            <small>Travel Date</small>
                            <strong>
                              {formatDate(booking.travel_date)}
                            </strong>
                          </div>

                        </div>

                        <div className="ww-reservation-detail">

                          <Users size={21} />

                          <div>
                            <small>Travelers</small>
                            <strong>
                              {booking.travelers}{" "}
                              {Number(booking.travelers) === 1
                                ? "Traveler"
                                : "Travelers"}
                            </strong>
                          </div>

                        </div>

                      </div>

                      <div className="ww-reservation-bottom">

                        <div>

                          <small>Booking Reference</small>

                          <strong>
                            #{booking.booking_id}
                          </strong>

                        </div>

                        <div className="ww-reservation-price">

                          <small>Booking Amount</small>

                          <strong>
                            {booking.price !== null &&
                            booking.price !== undefined &&
                            booking.price !== "" &&
                            Number.isFinite(Number(booking.price))
                              ? `₹${Number(
                                  booking.price
                                ).toLocaleString("en-IN")}`
                              : "Not available"}
                          </strong>

                        </div>

                      </div>

                      {statusClass === "pending" && (

                        <button
                          type="button"
                          className="ww-cancel-booking"
                          disabled={cancellingId !== null}
                          onClick={() =>
                            cancelBooking(booking.booking_id)
                          }
                        >

                          {isCancelling ? (

                            <>
                              <LoaderCircle
                                size={18}
                                className="ww-bookings-spinner"
                              />
                              Cancelling...
                            </>

                          ) : (

                            <>
                              <XCircle size={18} />
                              Cancel Booking
                            </>

                          )}

                        </button>

                      )}

                      {statusClass === "cancelled" && (

                        <p className="ww-cancelled-note">
                          This reservation has been cancelled.
                        </p>

                      )}

                    </article>

                  );

                })}

              </div>

            )}

          </>

        )}

      </section>

      {/* BOTTOM CTA */}

      <section className="ww-bookings-cta">

        <Compass size={36} />

        <span>THERE IS ALWAYS MORE TO DISCOVER</span>

        <h2>Where will you go next?</h2>

        <p>
          Beautiful destinations and unforgettable
          experiences are waiting for you.
        </p>

        <Link to="/destinations">
          Find Your Next Adventure
          <ArrowUpRight size={18} />
        </Link>

      </section>

    </main>
  );
}

export default MyBookings;