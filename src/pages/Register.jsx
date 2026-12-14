import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
  Compass,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  LoaderCircle,
  Mountain
} from "lucide-react";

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

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // HANDLE INPUT CHANGES

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setSuccess("");
  };

  // HANDLE REGISTRATION

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(form.fullName.trim())) {
      setError("Please enter a valid full name.");
      return;
    }

    if (
      form.fullName.trim().length < 2 ||
      form.fullName.trim().length > 50
    ) {
      setError("Name must be between 2 and 50 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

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

      setSuccess(
        response.data.message ||
        "Your account has been created successfully."
      );

      setForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

      setShowPassword(false);
      setShowConfirmPassword(false);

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
    <main className="ww-register">

      <div className="ww-register-layout">

        {/* LEFT IMAGE PANEL */}

        <section className="ww-register-visual">

          <div className="ww-register-visual-top">

            <Compass size={27} />

            <span>WANDERWAY</span>

          </div>

          <div className="ww-register-visual-content">

            <span>EVERY ADVENTURE HAS A BEGINNING</span>

            <h2>
              New places.
              <br />
              New stories.
              <br />
              <em>A new journey.</em>
            </h2>

            <p>
              Join WanderWay and discover extraordinary
              destinations, meaningful experiences and
              unforgettable journeys across India.
            </p>

          </div>

          <div className="ww-register-visual-bottom">

            <Mountain size={22} />

            <span>EXPLORE INCREDIBLE INDIA</span>

          </div>

        </section>

        {/* RIGHT REGISTRATION PANEL */}

        <section className="ww-register-panel">

          <div className="ww-register-wrapper">

            <div className="ww-register-brand">

              <Compass size={30} />

            </div>

            <span className="ww-register-eyebrow">
              YOUR JOURNEY BEGINS HERE
            </span>

            <h1>Become a wanderer.</h1>

            <p className="ww-register-description">
              Create your WanderWay account and start
              planning your next beautiful adventure.
            </p>

            <form
              className="ww-register-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* FULL NAME */}

              <div className="ww-register-field">

                <label htmlFor="register-name">
                  Full Name
                </label>

                <div className="ww-register-input">

                  <UserRound size={19} />

                  <input
                    type="text"
                    id="register-name"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    maxLength={50}
                    autoComplete="name"
                    required
                  />

                </div>

              </div>

              {/* EMAIL ADDRESS */}

              <div className="ww-register-field">

                <label htmlFor="register-email">
                  Email Address
                </label>

                <div className="ww-register-input">

                  <Mail size={19} />

                  <input
                    type="email"
                    id="register-email"
                    name="email"
                    placeholder="Enter your email address"
                    value={form.email}
                    onChange={handleChange}
                    maxLength={100}
                    autoComplete="email"
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="ww-register-field">

                <label htmlFor="register-password">
                  Password
                </label>

                <div className="ww-register-input">

                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    id="register-password"
                    name="password"
                    placeholder="Create your password"
                    value={form.password}
                    onChange={handleChange}
                    minLength={8}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="ww-register-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >

                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}

                  </button>

                </div>

                <small className="ww-register-password-hint">
                  Use at least 8 characters.
                </small>

              </div>

              {/* CONFIRM PASSWORD */}

              <div className="ww-register-field">

                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>

                <div className="ww-register-input">

                  <LockKeyhole size={19} />

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    id="register-confirm-password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="ww-register-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmed password"
                        : "Show confirmed password"
                    }
                  >

                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}

                  </button>

                </div>

                {form.confirmPassword && (

                  <small
                    className={`ww-password-match ${
                      form.password === form.confirmPassword
                        ? "matched"
                        : "unmatched"
                    }`}
                  >

                    {form.password === form.confirmPassword ? (
                      <>
                        <CheckCircle size={14} />
                        Passwords match
                      </>
                    ) : (
                      <>
                        <AlertCircle size={14} />
                        Passwords do not match
                      </>
                    )}

                  </small>

                )}

              </div>

              {/* ERROR MESSAGE */}

              {error && (

                <div
                  className="ww-register-message error"
                  role="alert"
                >

                  <AlertCircle size={21} />

                  <span>{error}</span>

                </div>

              )}

              {/* SUCCESS MESSAGE */}

              {success && (

                <div
                  className="ww-register-message success"
                  role="status"
                >

                  <CheckCircle size={23} />

                  <div>

                    <p>{success}</p>

                    <Link to="/login">
                      Sign in to your account
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              )}

              {/* SUBMIT BUTTON */}

              <button
                className="ww-register-submit"
                type="submit"
                disabled={loading}
              >

                {loading ? (

                  <>
                    <LoaderCircle
                      size={20}
                      className="ww-register-spinner"
                    />

                    Creating Your Account...
                  </>

                ) : (

                  <>
                    Create Your Account
                    <ArrowRight size={20} />
                  </>

                )}

              </button>

            </form>

            {/* LOGIN LINK */}

            <div className="ww-register-divider">

              <span>ALREADY A WANDERER?</span>

            </div>

            <p className="ww-register-switch">

              Your next adventure is waiting.

              <Link to="/login">
                Sign In to Your Account
                <ArrowRight size={17} />
              </Link>

            </p>

            <Link
              to="/destinations"
              className="ww-register-explore"
            >
              Continue exploring destinations
            </Link>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Register;