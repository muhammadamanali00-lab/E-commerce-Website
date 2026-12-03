
import { Link } from "react-router-dom";
import ShoeCard from "./ShoeCard";
import { useCart } from "../context/CartContext";

const shoes = [
  {
    id: 1,
    name: "Air Motion Red",
    category: "RUNNING",
    price: 8500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 2,
    name: "Street Runner Black",
    category: "CASUAL",
    price: 9500,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
  },
  {
    id: 3,
    name: "Classic White",
    category: "LIFESTYLE",
    price: 7500,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700"
  },
  {
    id: 4,
    name: "Urban Sport",
    category: "SPORTS",
    price: 10500,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700"
  }
];

export default function ProductSlider() {
  const { cart, addToCart } = useCart();

  return (
    <section className="collection" id="collection">

      <div className="collection-heading">
        <div>
          <span>OUR COLLECTION</span>
          <h2>FIND YOUR <b>PERFECT STEP.</b></h2>
        </div>

        <Link to="/cart" className="cart-link">
          CART ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </Link>
      </div>

      <div className="shoe-grid">
        {shoes.map((shoe) => (
          <ShoeCard
            key={shoe.id}
            shoe={shoe}
            onAdd={addToCart}
          />
        ))}
      </div>

    </section>
  );
}
