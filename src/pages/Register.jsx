
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setSuccess("");
  };

  // Submit registration form
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate full name
    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(form.fullName.trim())) {
      setError("Please enter a valid full name.");
      return;
    }

    if (form.fullName.trim().length > 50) {
      setError("Name cannot exceed 50 characters.");
      return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate password
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Confirm password
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          password: form.password
        }
      );

      setSuccess(response.data.message);

      setForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

    } catch (err) {
      console.error("Registration error:", err);

      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <h1>Create Account</h1>

        <p>
          Join WanderWay and discover amazing destinations.
        </p>

        {/* Full Name */}
        <label htmlFor="fullName">Full Name</label>

        <input
          type="text"
          id="fullName"
          name="fullName"
          placeholder="Enter your full name"
          value={form.fullName}
          onChange={handleChange}
          maxLength="50"
          required
        />

        {/* Email */}
        <label htmlFor="email">Email Address</label>

        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          maxLength="100"
          required
        />

        {/* Password */}
        <label htmlFor="password">Password</label>

        <input
          type="password"
          id="password"
          name="password"
          placeholder="Create a password"
          value={form.password}
          onChange={handleChange}
          minLength="8"
          required
        />

        {/* Confirm Password */}
        <label htmlFor="confirmPassword">Confirm Password</label>

        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        {/* Error Message */}
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {/* Success Message */}
        {success && (
          <p className="auth-success" role="status">
            {success}
          </p>
        )}

        {/* Submit Button */}
        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </form>

    </main>
  );
}

export default Register;
