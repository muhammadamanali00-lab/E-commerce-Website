
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    total
  } = useCart();

  return (
    <section className="cart-page">

      <h1>YOUR SHOPPING BAG.</h1>
      <p className="cart-subtitle">Your style, your choice.</p>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Discover your favourite sneakers.</p>

          <Link to="/" className="continue-btn">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>Rs. {item.price.toLocaleString("en-PK")}</p>

                  <div className="quantity">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 />
                </button>

              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>ORDER SUMMARY</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs. {total.toLocaleString("en-PK")}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <h3>Rs. {total.toLocaleString("en-PK")}</h3>
            </div>

            <Link to="/checkout" className="checkout-btn">
  PROCEED TO CHECKOUT →
</Link>

            <Link to="/" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>

        </div>
      )}

    </section>
  );
}
