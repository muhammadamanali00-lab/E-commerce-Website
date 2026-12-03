
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <span className="hero-tag">
          NEW COLLECTION 2026
        </span>

        <h1>
          STEP INTO
          <br />
          <span>YOUR STYLE.</span>
        </h1>

        <p>
          Discover your next move with premium
          sneakers designed for everyday legends.
        </p>

        <Link to="/shop" className="hero-btn">
          EXPLORE COLLECTION →
        </Link>

        <div className="hero-stats">
          <div>
            <h3>50+</h3>
            <small>DESIGNS</small>
          </div>

          <div>
            <h3>100%</h3>
            <small>COMFORT</small>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
          alt="Urban Step red sneaker"
        />
        <div className="shoe-label">
          URBAN STEP / 001
        </div>
      </div>

    </section>
  );
}
