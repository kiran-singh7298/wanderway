import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";

import {
  CalendarDays,
  Send,
  Compass,
  MapPin,
  Users,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  ArrowUpRight,
  Luggage
} from "lucide-react";

import "./Booking.css";

const getSavedUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem("wanderway-user")
    ) || {};
  } catch {
    return {};
  }
};

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const savedUser = getSavedUser();
  const packageName = location.state?.packageName || "";

  const [form, setForm] = useState({
    name: savedUser.fullName || "",
    email: savedUser.email || "",
    phone: "",
    destination: location.state?.destination || "",
    travelDate: "",
    travelers: "1"
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // HANDLE INPUT CHANGES

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name" && !/^[A-Za-z '-]*$/.test(value)) {
      return;
    }

    if (name === "phone" && !/^[0-9]{0,10}$/.test(value)) {
      return;
    }

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setMessage("");
    setMessageType("");
  };

  // FORM VALIDATION

  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(form.name.trim())) {
      newErrors.name = "Please enter a valid name.";
    } else if (
      form.name.trim().length < 2 ||
      form.name.trim().length > 50
    ) {
      newErrors.name = "Name must be between 2 and 50 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[6-9][0-9]{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!form.destination.trim()) {
      newErrors.destination = "Please enter your destination.";
    }

    if (!form.travelDate) {
      newErrors.travelDate = "Please select a travel date.";
    } else if (form.travelDate < minimumDate) {
      newErrors.travelDate = "Travel date cannot be in the past.";
    }

    if (
      !Number.isInteger(Number(form.travelers)) ||
      Number(form.travelers) < 1 ||
      Number(form.travelers) > 10
    ) {
      newErrors.travelers = "Select between 1 and 10 travelers.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT BOOKING

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const token = localStorage.getItem("wanderway-token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!validateForm()) {
      setMessage("");
      return;
    }

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/bookings",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone,
          destination: form.destination.trim(),
          travelDate: form.travelDate,
          travelers: Number(form.travelers)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        `${response.data.message} Your Booking ID is ${response.data.bookingId}.`
      );

      setMessageType("success");

      setForm((previous) => ({
        ...previous,
        phone: "",
        travelDate: "",
        travelers: "1"
      }));

      setErrors({});

    } catch (error) {
      console.error("Booking error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("wanderway-token");
        localStorage.removeItem("wanderway-user");

        navigate("/login");
      } else {
        setMessage(
          error.response?.data?.message ||
          "Unable to submit booking. Please try again."
        );

        setMessageType("error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="ww-booking">

      {/* HERO SECTION */}

      <section className="ww-booking-hero">

        <div className="ww-booking-hero-content">

          <span className="ww-booking-eyebrow">
            <Compass size={18} />
            YOUR NEXT ADVENTURE AWAITS
          </span>

          <h1>
            Every journey begins
            <br />
            <em>with a first step.</em>
          </h1>

          <p>
            Tell us where you dream of going.
            Your next memorable experience starts here.
          </p>

        </div>

      </section>

      {/* MAIN BOOKING SECTION */}

      <section className="ww-booking-content">

        <div className="ww-booking-heading">

          <span>LET'S PLAN YOUR JOURNEY</span>

          <h2>Make your travel dreams a reality.</h2>

          <p>
            Complete your details below to submit
            your travel booking request.
          </p>

        </div>

        <div className="ww-booking-grid">

          {/* LEFT PANEL */}

          <aside className="ww-booking-sidebar">

            <div className="ww-booking-intro">

              <Luggage size={40} />

              <span>THE JOURNEY IS YOURS</span>

              <h2>Adventure is calling.</h2>

              <p>
                Whether you are dreaming of mountains,
                beaches or cultural experiences,
                WanderWay helps you plan your next escape.
              </p>

              <div className="ww-booking-benefit">

                <Compass size={23} />

                <div>
                  <h3>Explore Your Way</h3>
                  <p>Choose a destination that inspires you.</p>
                </div>

              </div>

              <div className="ww-booking-benefit">

                <CalendarDays size={23} />

                <div>
                  <h3>Flexible Planning</h3>
                  <p>Select your preferred travel date.</p>
                </div>

              </div>

              <div className="ww-booking-benefit">

                <ShieldCheck size={23} />

                <div>
                  <h3>Account-Based Booking</h3>
                  <p>Manage your requests through your account.</p>
                </div>

              </div>

            </div>

            {/* LIVE TRIP SUMMARY */}

            <div className="ww-trip-summary">

              <span>YOUR UPCOMING ADVENTURE</span>

              <h2>Trip Summary</h2>

              {packageName && (
                <div className="ww-summary-item">

                  <Luggage size={21} />

                  <div>
                    <small>Selected Package</small>
                    <strong>{packageName}</strong>
                  </div>

                </div>
              )}

              <div className="ww-summary-item">

                <MapPin size={21} />

                <div>
                  <small>Destination</small>
                  <strong>
                    {form.destination || "Not selected yet"}
                  </strong>
                </div>

              </div>

              <div className="ww-summary-item">

                <CalendarDays size={21} />

                <div>
                  <small>Travel Date</small>
                  <strong>
                    {form.travelDate
                      ? new Date(
                          `${form.travelDate}T00:00:00`
                        ).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })
                      : "Choose your travel date"}
                  </strong>
                </div>

              </div>

              <div className="ww-summary-item">

                <Users size={21} />

                <div>
                  <small>Travelers</small>
                  <strong>
                    {form.travelers}{" "}
                    {Number(form.travelers) === 1
                      ? "Traveler"
                      : "Travelers"}
                  </strong>
                </div>

              </div>

              <p className="ww-summary-note">
                This is a booking request.
                No payment is collected at this stage.
              </p>

            </div>

          </aside>

          {/* BOOKING FORM */}

          <form
            className="ww-booking-form"
            onSubmit={handleSubmit}
            noValidate
          >

            <span className="ww-booking-form-label">
              YOUR TRAVEL DETAILS
            </span>

            <h2>Book your next escape.</h2>

            <p className="ww-booking-form-intro">
              Please provide your personal and travel information.
            </p>

            <div className="ww-booking-field">

              <label htmlFor="booking-name">Full Name</label>

              <input
                id="booking-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                maxLength={50}
                required
              />

              {errors.name && (
                <small className="ww-booking-field-error">
                  {errors.name}
                </small>
              )}

            </div>

            <div className="ww-booking-field">

              <label htmlFor="booking-email">
                Email Address
              </label>

              <input
                id="booking-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                maxLength={100}
                required
              />

              {errors.email && (
                <small className="ww-booking-field-error">
                  {errors.email}
                </small>
              )}

            </div>

            <div className="ww-booking-field">

              <label htmlFor="booking-phone">
                Phone Number
              </label>

              <input
                id="booking-phone"
                type="tel"
                inputMode="numeric"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                value={form.phone}
                onChange={handleChange}
                maxLength={10}
                required
              />

              {errors.phone && (
                <small className="ww-booking-field-error">
                  {errors.phone}
                </small>
              )}

            </div>

            <div className="ww-booking-field">

              <label htmlFor="booking-destination">
                Destination
              </label>

              <input
                id="booking-destination"
                type="text"
                name="destination"
                placeholder="Where would you like to go?"
                value={form.destination}
                onChange={handleChange}
                maxLength={80}
                required
              />

              {errors.destination && (
                <small className="ww-booking-field-error">
                  {errors.destination}
                </small>
              )}

            </div>

            <div className="ww-booking-form-row">

              <div className="ww-booking-field">

                <label htmlFor="booking-date">
                  Travel Date
                </label>

                <input
                  id="booking-date"
                  type="date"
                  name="travelDate"
                  min={minimumDate}
                  value={form.travelDate}
                  onChange={handleChange}
                  required
                />

                {errors.travelDate && (
                  <small className="ww-booking-field-error">
                    {errors.travelDate}
                  </small>
                )}

              </div>

              <div className="ww-booking-field">

                <label htmlFor="booking-travelers">
                  Number of Travelers
                </label>

                <select
                  id="booking-travelers"
                  name="travelers"
                  value={form.travelers}
                  onChange={handleChange}
                >

                  {Array.from(
                    { length: 10 },
                    (_, index) => index + 1
                  ).map((number) => (
                    <option key={number} value={number}>
                      {number}{" "}
                      {number === 1 ? "Traveler" : "Travelers"}
                    </option>
                  ))}

                </select>

                {errors.travelers && (
                  <small className="ww-booking-field-error">
                    {errors.travelers}
                  </small>
                )}

              </div>

            </div>

            <button
              className="ww-booking-submit"
              type="submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="ww-booking-spinner"
                  />
                  Submitting Your Request...
                </>
              ) : (
                <>
                  Submit Booking Request
                  <Send size={18} />
                </>
              )}

            </button>

            {message && (
              <div
                className={`ww-booking-message ${messageType}`}
                role={messageType === "error" ? "alert" : "status"}
              >

                {messageType === "success" ? (
                  <CheckCircle size={24} />
                ) : (
                  <AlertCircle size={24} />
                )}

                <div>

                  <p>{message}</p>

                  {messageType === "success" && (
                    <Link to="/my-bookings">
                      View My Bookings
                      <ArrowUpRight size={16} />
                    </Link>
                  )}

                </div>

              </div>
            )}

            <p className="ww-booking-help">
              Need help planning your journey?{" "}
              <Link to="/contact">Contact us</Link>
            </p>

          </form>

        </div>

      </section>

    </main>
  );
}

export default Booking;