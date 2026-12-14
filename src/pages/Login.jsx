import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Compass,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  LoaderCircle,
  Mountain
} from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // HANDLE INPUT CHANGES

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setError("");
  };

  // HANDLE LOGIN

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!form.email.trim() || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: form.email.trim(),
          password: form.password
        }
      );

      localStorage.setItem(
        "wanderway-token",
        response.data.token
      );

      localStorage.setItem(
        "wanderway-user",
        JSON.stringify(response.data.user)
      );

      navigate("/");

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.response?.data?.message ||
        "Login failed. Please check your details."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="ww-login">

      <div className="ww-login-layout">

        {/* LEFT IMAGE PANEL */}

        <section className="ww-login-visual">

          <div className="ww-login-visual-top">

            <Compass size={27} />

            <span>WANDERWAY</span>

          </div>

          <div className="ww-login-visual-content">

            <span>THE WORLD IS YOURS TO EXPLORE</span>

            <h2>
              Somewhere,
              <br />
              something beautiful
              <br />
              <em>is waiting.</em>
            </h2>

            <p>
              Discover new places, embrace new experiences
              and create memories that last a lifetime.
            </p>

          </div>

          <div className="ww-login-visual-bottom">

            <Mountain size={22} />

            <span>
              EXPLORE INCREDIBLE INDIA
            </span>

          </div>

        </section>

        {/* RIGHT LOGIN PANEL */}

        <section className="ww-login-panel">

          <div className="ww-login-form-wrapper">

            <div className="ww-login-brand">

              <Compass size={30} />

            </div>

            <span className="ww-login-eyebrow">
              YOUR ADVENTURE CONTINUES
            </span>

            <h1>Welcome back.</h1>

            <p className="ww-login-description">
              Sign in to your WanderWay account and
              continue exploring beautiful destinations.
            </p>

            <form
              className="ww-login-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* EMAIL */}

              <div className="ww-login-field">

                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="ww-login-input">

                  <Mail size={19} />

                  <input
                    type="email"
                    id="login-email"
                    name="email"
                    placeholder="Enter your email address"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="ww-login-field">

                <label htmlFor="login-password">
                  Password
                </label>

                <div className="ww-login-input">

                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    id="login-password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="ww-password-toggle"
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

              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <div
                  className="ww-login-error"
                  role="alert"
                >

                  <AlertCircle size={20} />

                  <span>{error}</span>

                </div>
              )}

              {/* LOGIN BUTTON */}

              <button
                className="ww-login-submit"
                type="submit"
                disabled={loading}
              >

                {loading ? (
                  <>
                    <LoaderCircle
                      size={20}
                      className="ww-login-spinner"
                    />

                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={20} />
                  </>
                )}

              </button>

            </form>

            {/* REGISTER LINK */}

            <div className="ww-login-divider">
              <span>NEW TO WANDERWAY?</span>
            </div>

            <p className="ww-login-switch">

              Every great journey starts somewhere.

              <Link to="/register">
                Create Your Account
                <ArrowRight size={17} />
              </Link>

            </p>

            <Link
              to="/destinations"
              className="ww-login-explore"
            >
              Continue exploring destinations
            </Link>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Login;