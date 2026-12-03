
import { useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import ShoeCard from "../components/ShoeCard";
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
  },
  {
    id: 5,
    name: "Air Max Black",
    category: "RUNNING",
    price: 11500,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700"
  },
  {
    id: 6,
    name: "Street Flex",
    category: "CASUAL",
    price: 9000,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700"
  },
  {
    id: 7,
    name: "White Classic Pro",
    category: "LIFESTYLE",
    price: 12000,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"
  },
  {
    id: 8,
    name: "Sport Runner",
    category: "SPORTS",
    price: 10500,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700"
  },
  {
    id: 9,
    name: "Air Force Street",
    category: "CASUAL",
    price: 10500,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=700"
  },
  {
    id: 10,
    name: "Midnight Runner",
    category: "RUNNING",
    price: 14000,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700"
  },
  {
    id: 11,
    name: "Cloud White",
    category: "LIFESTYLE",
    price: 9200,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700"
  },
  {
    id: 12,
    name: "Velocity Pro",
    category: "SPORTS",
    price: 15500,
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=700"
  },
  {
    id: 13,
    name: "Street Flex Red",
    category: "CASUAL",
    price: 11000,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700"
  },
  {
    id: 14,
    name: "Dark Phantom",
    category: "LIFESTYLE",
    price: 13000,
    image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=700"
  },
  {
    id: 15,
    name: "Power Sprint",
    category: "RUNNING",
    price: 12500,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700"
  },
  {
    id: 16,
    name: "Urban Classic",
    category: "CASUAL",
    price: 8500,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700"
  },
  {
    id: 17,
    name: "Sport X Black",
    category: "SPORTS",
    price: 14500,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700"
  },
  {
    id: 18,
    name: "Red Storm",
    category: "RUNNING",
    price: 16000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 19,
    name: "Premium White",
    category: "LIFESTYLE",
    price: 13500,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700"
  },
  {
    id: 20,
    name: "Street Legend",
    category: "CASUAL",
    price: 11800,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700"
  }
];

const categories = [
  "ALL",
  "RUNNING",
  "CASUAL",
  "LIFESTYLE",
  "SPORTS"
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");

  const { cart, addToCart } = useCart();

  const filteredShoes = shoes.filter((shoe) => {
    const matchesCategory =
      activeCategory === "ALL" ||
      shoe.category === activeCategory;

    const matchesSearch =
      shoe.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <main className="shop-page">

      <div className="shop-heading">
        <div>
          <span>URBAN STEP COLLECTION</span>
          <h1>FIND YOUR PERFECT STEP.</h1>
          <p>Explore our latest sneaker collection.</p>
        </div>

        <LinkToCart count={cartCount} />
      </div>

      <div className="shop-controls">

        <div className="shop-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="shop-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search shoes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      </div>

      <div className="shop-results">
        <h2>OUR PRODUCTS</h2>
        <span>{filteredShoes.length} Products Found</span>
      </div>

      {filteredShoes.length > 0 ? (
        <div className="shoe-grid">
          {filteredShoes.map((shoe) => (
            <ShoeCard
              key={shoe.id}
              shoe={shoe}
              onAdd={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="no-products">
          <h3>No Shoes Found</h3>
          <p>Try another search or category.</p>
        </div>
      )}

    </main>
  );
}

function LinkToCart({ count }) {
  return (
    <a href="/cart" className="shop-cart">
      <ShoppingBag size={20} />
      <span>{count}</span>
    </a>
  );
}
