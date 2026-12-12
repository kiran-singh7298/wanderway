
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { CalendarDays, Send } from "lucide-react";
import "./Booking.css";

// Get logged-in user details safely
const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("wanderway-user")) || {};
  } catch {
    return {};
  }
};

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const savedUser = getSavedUser();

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
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name" && !/^[A-Za-z ]*$/.test(value)) {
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
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(form.name.trim())) {
      newErrors.name = "Enter a valid name using letters only.";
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
    } else {
      const selectedDate = new Date(`${form.travelDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.travelDate = "Travel date cannot be in the past.";
      }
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

  // Submit booking to authenticated backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("wanderway-token");

    if (!token) {
      setMessage("Please login before making a booking.");
      navigate("/login");
      return;
    }

    if (!validateForm()) {
      setMessage("");
      return;
    }

    setLoading(true);
    setMessage("");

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

      // Keep logged-in user's name and email
      setForm({
        name: form.name,
        email: form.email,
        phone: "",
        destination: "",
        travelDate: "",
        travelers: "1"
      });

      setErrors({});
    } catch (error) {
      console.error("Booking error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("wanderway-token");
        localStorage.removeItem("wanderway-user");
        setMessage("Your session has expired. Please login again.");
        navigate("/login");
      } else {
        setMessage(
          error.response?.data?.message ||
          "Unable to submit booking. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="booking-page">

      <section className="booking-banner">
        <p>YOUR JOURNEY STARTS HERE</p>
        <h1>Book Your Dream Trip</h1>
        <span>
          Fill in your details to submit a booking request.
        </span>
      </section>

      <section className="booking-container">

        <div className="booking-intro">
          <CalendarDays size={42} />
          <h2>Plan Your Next Adventure</h2>
          <p>
            Share your travel details and start planning
            your next memorable journey.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>

          <h2>Travel Booking Form</h2>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              maxLength="50"
              required
            />
            {errors.name && (
              <small className="error-message">{errors.name}</small>
            )}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              maxLength="100"
              required
            />
            {errors.email && (
              <small className="error-message">{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              maxLength="10"
              required
            />
            {errors.phone && (
              <small className="error-message">{errors.phone}</small>
            )}
          </div>

          <div className="form-group">
            <label>Destination</label>
            <input
              type="text"
              name="destination"
              placeholder="Enter destination"
              value={form.destination}
              onChange={handleChange}
              maxLength="80"
              required
            />
            {errors.destination && (
              <small className="error-message">{errors.destination}</small>
            )}
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Travel Date</label>
              <input
                type="date"
                name="travelDate"
                min={new Date().toLocaleDateString("en-CA")}
                value={form.travelDate}
                onChange={handleChange}
                required
              />
              {errors.travelDate && (
                <small className="error-message">
                  {errors.travelDate}
                </small>
              )}
            </div>

            <div className="form-group">
              <label>Number of Travelers</label>
              <select
                name="travelers"
                value={form.travelers}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
              {errors.travelers && (
                <small className="error-message">
                  {errors.travelers}
                </small>
              )}
            </div>

          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Booking Request"}
            {!loading && <Send size={17} />}
          </button>

          {message && (
            <p className="success-message" role="status">
              {message}
            </p>
          )}

        </form>
      </section>
    </main>
  );
}

export default Booking;
