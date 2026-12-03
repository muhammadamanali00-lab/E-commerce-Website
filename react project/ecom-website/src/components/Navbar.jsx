
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <Link to="/" className="logo" onClick={closeMenu}>
        URBAN<span>STEP.</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <a href="/#collection">Collection</a>
        <a href="/#about">About</a>
      </div>

      <div className="nav-icons">

        <button
          className="search-icon"
          aria-label="Search"
          onClick={() => {
            window.location.href = "/shop";
          }}
        >
          <Search />
        </button>

        <Link to="/cart" className="cart-icon">
          <ShoppingBag />
          <span>{cartCount}</span>
        </Link>

        <Link to="/sign-in" className="nav-login">
          Login
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>

      {menuOpen && (
        <div className="mobile-nav">

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/shop" onClick={closeMenu}>
            Shop
          </NavLink>

          <a href="/#collection" onClick={closeMenu}>
            Collection
          </a>

          <Link to="/cart" onClick={closeMenu}>
            Cart ({cartCount})
          </Link>

          <Link to="/sign-in" onClick={closeMenu}>
            Login
          </Link>

        </div>
      )}

    </nav>
  );
}
