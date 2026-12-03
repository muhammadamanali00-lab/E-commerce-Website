
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { supabase } from "../lib/supabase";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, total, clearCart } = useCart();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/shop");
      return;
    }

    setLoading(true);

    const orderData = {
      customer_name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      city: form.city.trim(),
      address: form.address.trim(),

      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),

      total_amount: total,
      payment_method: "Cash on Delivery",
      status: "Pending"
    };

    try {
      const { error } = await supabase
        .from("orders")
        .insert([orderData]);

      if (error) {
        throw error;
      }

      const order = {
        ...orderData,
        id: `US-${Date.now()}`
      };

      clearCart();

      navigate("/order-success", {
        state: { order }
      });

    } catch (error) {
      console.error("Order Error:", error);
      console.error("Message:", error.message);
      console.error("Code:", error.code);
      console.error("Details:", error.details);

      alert(error.message || "Order failed! Please try again.");

    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty!</h2>
        <p>Add some sneakers before checkout.</p>

        <button onClick={() => navigate("/shop")}>
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-left">
          <h1>CHECKOUT.</h1>
          <p className="checkout-subtitle">
            Complete your order with your delivery details.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="checkout-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="03XXXXXXXXX"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-form-group">
              <label>Email Address (Optional)</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="checkout-form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter your city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-form-group">
              <label>Complete Delivery Address</label>
              <textarea
                name="address"
                placeholder="House number, street, area..."
                value={form.address}
                onChange={handleChange}
                required
                rows="4"
              />
            </div>

            <div className="payment-method">
              <h3>Payment Method</h3>

              <div className="payment-option">
                <span>Cash on Delivery</span>
                <span className="cod-label">COD</span>
              </div>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={loading}
            >
              {loading ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>
          </form>
        </div>

        <div className="checkout-right">
          <h2>YOUR ORDER</h2>

          <div className="checkout-items">
            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <div className="checkout-item-info">
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                </div>

                <span>
                  Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                </span>
              </div>
            ))}
          </div>

          <div className="checkout-total">
            <span>Total Amount</span>

            <strong>
              Rs. {total.toLocaleString("en-PK")}
            </strong>
          </div>

          <p className="checkout-note">
            Your order will be delivered to your provided address.
          </p>
        </div>

      </div>
    </div>
  );
}
