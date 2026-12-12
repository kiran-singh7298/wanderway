
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight, Clock } from "lucide-react";
import "./Packages.css";

const packages = [
  {
    id: 1,
    name: "Royal Rajasthan Tour",
    location: "Jaipur & Udaipur",
    price: 11999,
    duration: "5 Days / 4 Nights",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=800",
    description: "Explore royal palaces, forts and beautiful lakes.",
    features: ["Hotel Stay", "Sightseeing", "Breakfast"]
  },
  {
    id: 2,
    name: "Himalayan Adventure",
    location: "Manali",
    price: 14999,
    duration: "6 Days / 5 Nights",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
    description: "Experience mountains, adventure and beautiful valleys.",
    features: ["Hotel Stay", "Adventure Activities", "Transport"]
  },
  {
    id: 3,
    name: "Goa Beach Holiday",
    location: "Goa",
    price: 9999,
    duration: "4 Days / 3 Nights",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    description: "Enjoy beaches, sunsets and a relaxing holiday.",
    features: ["Hotel Stay", "Breakfast", "Local Sightseeing"]
  },
  {
    id: 4,
    name: "Kerala Nature Escape",
    location: "Kerala",
    price: 16999,
    duration: "5 Days / 4 Nights",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
    description: "Discover peaceful backwaters and green landscapes.",
    features: ["Hotel Stay", "Houseboat Experience", "Breakfast"]
  }
];

function Packages() {
  return (
    <main className="packages-page">
      <section className="packages-banner">
        <p>TRAVEL MORE, WORRY LESS</p>
        <h1>Choose Your Perfect Package</h1>
        <span>Memorable journeys at amazing prices.</span>
      </section>

      <section className="packages-content">
        <div className="section-heading">
          <p>OUR TRAVEL DEALS</p>
          <h2>Popular Tour Packages</h2>
        </div>

        <div className="packages-grid">
          {packages.map((item) => (
            <article className="package-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="package-info">
                <p className="package-location">{item.location}</p>
                <h3>{item.name}</h3>
                <p className="package-description">{item.description}</p>

                <div className="package-duration">
                  <Clock size={16} /> {item.duration}
                </div>

                <div className="package-features">
                  {item.features.map((feature) => (
                    <p key={feature}>
                      <CheckCircle size={15} /> {feature}
                    </p>
                  ))}
                </div>

                <div className="package-bottom">
                  <div>
                    <small>Starting from</small>
                    <h3>₹{item.price.toLocaleString("en-IN")}</h3>
                    <small>per person</small>
                  </div>

                  <Link
                    to="/booking"
                    state={{ destination: item.location, packageName: item.name }}
                  >
                    Book Now <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Packages;
