
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, ShoppingBag } from "lucide-react";

export default function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="order-success-page">
        <h2>No order details found!</h2>
        <button onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="order-success-page">

      <div className="success-card">

        <div className="success-icon">
          <CheckCircle size={65} />
        </div>

        <span className="success-brand">URBAN STEP</span>

        <h1>ORDER PLACED!</h1>

        <p className="success-message">
          Thank you for shopping with Urban Step.
          Your order has been successfully placed.
        </p>

        <div className="success-order-details">

          <div>
            <span>Order ID</span>
            <strong>#{order.id}</strong>
          </div>

          <div>
            <span>Customer</span>
            <strong>{order.customer_name}</strong>
          </div>

          <div>
            <span>Payment</span>
            <strong>{order.payment_method}</strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong className="pending-status">
              {order.status}
            </strong>
          </div>

          <div>
            <span>Total Amount</span>
            <strong>
              Rs. {Number(order.total_amount).toLocaleString("en-PK")}
            </strong>
          </div>

        </div>

        <p className="success-note">
          We will deliver your order to your provided address.
        </p>

        <button
          className="success-shop-btn"
          onClick={() => navigate("/shop")}
        >
          <ShoppingBag size={18} />
          CONTINUE SHOPPING
        </button>

      </div>

    </section>
  );
}
