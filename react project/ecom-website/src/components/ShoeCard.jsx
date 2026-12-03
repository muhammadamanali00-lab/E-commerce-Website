
import { useState } from "react";
import { ShoppingBag, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ShoeCard({ shoe, onAdd }) {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  const openDetails = () => {
    navigate(`/product/${shoe.id}`, {
      state: { shoe }
    });
  };

  const handleAdd = (e) => {
    if (e) e.stopPropagation();

    onAdd(shoe);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  return (
    <>
      <div className="shoe-card">

        <div
          className="shoe-image"
          onClick={openDetails}
          style={{ cursor: "pointer" }}
        >
          <span className="shoe-badge">NEW</span>

          <img src={shoe.image} alt={shoe.name} />

          <button
            className="quick-add"
            onClick={handleAdd}
          >
            <ShoppingBag size={17} />
            Quick Add
          </button>
        </div>

        <div className="shoe-details">
          <p>{shoe.category}</p>

          <h3
            onClick={openDetails}
            style={{ cursor: "pointer" }}
          >
            {shoe.name}
          </h3>

          <div className="shoe-bottom">
            <h4>Rs. {shoe.price.toLocaleString("en-PK")}</h4>

            <button onClick={handleAdd}>+</button>
          </div>

          <button
            className="view-details"
            onClick={openDetails}
          >
            VIEW DETAILS →
          </button>
        </div>
      </div>

      {showToast && (
        <div className="cart-toast">
          <CheckCircle2 size={23} />

          <div>
            <strong>Added Successfully!</strong>
            <p>{shoe.name} added to your cart.</p>
          </div>
        </div>
      )}
    </>
  );
}
