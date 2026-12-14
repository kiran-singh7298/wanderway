import { useState } from "react";
import axios from "axios";
import {
  Mail,
  MapPin,
  Compass,
  Send,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  LoaderCircle
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setSuccess("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[A-Za-z\s'-]{2,50}$/.test(form.name.trim())) {
      setError("Please enter a valid name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setError("Please enter a valid email.");
      return;
    }

    if (form.message.trim().length < 10) {
      setError("Message must contain at least 10 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim()
        }
      );

      setSuccess(response.data.message);

      setForm({
        name: "",
        email: "",
        message: ""
      });
    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="ww-contact">

      {/* HERO SECTION */}

      <section className="ww-contact-hero">

        <div className="ww-contact-hero-content">

          <span className="ww-contact-eyebrow">
            <MessageCircle size={18} />
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Great journeys begin
            <br />
            <em>with a conversation.</em>
          </h1>

          <p>
            Have a question, a travel dream or something
            you would like to share? We are here to listen.
          </p>

        </div>

      </section>

      {/* CONTACT SECTION */}

      <section className="ww-contact-content">

        <div className="ww-contact-heading">

          <span>LET'S CONNECT</span>

          <h2>How can we help you?</h2>

          <p>
            Tell us what is on your mind and take the
            first step towards your next adventure.
          </p>

        </div>

        <div className="ww-contact-grid">

          {/* CONTACT INFORMATION */}

          <aside className="ww-contact-info">

            <Compass size={40} />

            <h2>Let's talk travel.</h2>

            <p className="ww-contact-intro">
              From choosing your next destination to finding
              the right travel package, we would love to hear
              from you.
            </p>

            <div className="ww-contact-method">

              <div className="ww-contact-icon">
                <Mail size={23} />
              </div>

              <div>
                <h3>Email Us</h3>
                <p>hello@wanderway.com</p>
              </div>

            </div>

            <div className="ww-contact-method">

              <div className="ww-contact-icon">
                <MapPin size={23} />
              </div>

              <div>
                <h3>Our Location</h3>
                <p>India</p>
              </div>

            </div>

            <div className="ww-contact-method">

              <div className="ww-contact-icon">
                <MessageCircle size={23} />
              </div>

              <div>
                <h3>Travel Enquiries</h3>
                <p>
                  Destinations, packages and booking assistance.
                </p>
              </div>

            </div>

            <div className="ww-contact-quote">

              <span>THE WANDERWAY PHILOSOPHY</span>

              <blockquote>
                "Life is short, and the world is wide."
              </blockquote>

            </div>

          </aside>

          {/* CONTACT FORM */}

          <form
            className="ww-contact-form"
            onSubmit={handleSubmit}
          >

            <span className="ww-form-label">
              DROP US A MESSAGE
            </span>

            <h2>We are listening.</h2>

            <p className="ww-form-intro">
              Fill in your details and tell us how we can help.
            </p>

            <div className="ww-form-group">

              <label htmlFor="contact-name">
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                maxLength={50}
                required
              />

            </div>

            <div className="ww-form-group">

              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                maxLength={100}
                required
              />

            </div>

            <div className="ww-form-group">

              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us about your travel plans or questions..."
                value={form.message}
                onChange={handleChange}
                rows={6}
                maxLength={2000}
                required
              />

              <span className="ww-character-count">
                {form.message.length}/2000 characters
              </span>

            </div>

            <button
              className="ww-contact-submit"
              type="submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="ww-contact-spinner"
                  />
                  Sending Message...
                </>
              ) : (
                <>
                  Send Your Message
                  <Send size={18} />
                </>
              )}

            </button>

            {success && (
              <div
                className="ww-contact-success"
                role="status"
              >
                <CheckCircle size={21} />
                <span>{success}</span>
              </div>
            )}

            {error && (
              <div
                className="ww-contact-error"
                role="alert"
              >
                <AlertCircle size={21} />
                <span>{error}</span>
              </div>
            )}

          </form>

        </div>

      </section>

      {/* BOTTOM SECTION */}

      <section className="ww-contact-bottom">

        <Compass size={35} />

        <span>KEEP EXPLORING</span>

        <h2>The world is waiting for you.</h2>

        <p>
          New places, new experiences and countless memories.
          Your next adventure starts with WanderWay.
        </p>

      </section>

    </main>
  );
}

export default Contact;