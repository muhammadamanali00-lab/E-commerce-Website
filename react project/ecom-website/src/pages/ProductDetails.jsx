
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const shoe = state?.shoe;

  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!shoe || shoe.id !== Number(id)) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/shop")}>
          Back to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!size) {
      alert("Please select your shoe size!");
      return;
    }

    addToCart({
      ...shoe,
      size,
      quantity
    });

    navigate("/cart");
  };

  return (
    <div className="product-details-page">

      <button
        className="back-button"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div className="product-details-container">

        <div className="product-details-image">
          <img src={shoe.image} alt={shoe.name} />
        </div>

        <div className="product-info">

          <span className="product-category">
            {shoe.category}
          </span>

          <h1>{shoe.name}</h1>

          <h2>
            Rs. {shoe.price.toLocaleString("en-PK")}
          </h2>

          <p className="product-description">
            Experience comfort, quality and style with
            Urban Step. Designed for your everyday look
            and maximum comfort.
          </p>

          <div className="size-section">
            <h3>Select Size</h3>

            <div className="size-options">
              {[39, 40, 41, 42, 43, 44].map((s) => (
                <button
                  key={s}
                  className={size === s ? "selected" : ""}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="quantity-section">
            <h3>Quantity</h3>

            <div className="quantity-control">
              <button
                onClick={() =>
                  setQuantity(Math.max(1, quantity - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>

          <button
            className="details-add-button"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={19} />
            ADD TO CART
          </button>

        </div>
      </div>
    </div>
  );
}
