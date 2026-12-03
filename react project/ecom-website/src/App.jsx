
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductSlider from "./components/ProductSlider";

import Cart from "./pages/Cart";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

// HOME PAGE
function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductSlider />
    </>
  );
}

// SHOP PAGE
function ShopPage() {
  return (
    <>
      <Navbar />
      <Shop />
    </>
  );
}

// CART PAGE
function CartPage() {
  return (
    <>
      <Navbar />
      <Cart />
    </>
  );
}

// PRODUCT DETAILS PAGE
function ProductPage() {
  return (
    <>
      <Navbar />
      <ProductDetails />
    </>
  );
}

// CHECKOUT PAGE
function CheckoutPage() {
  return (
    <>
      <Navbar />
      <Checkout />
    </>
  );
}

// ORDER SUCCESS PAGE
function OrderSuccessPage() {
  return (
    <>
      <Navbar />
      <OrderSuccess />
    </>
  );
}

// MAIN APP
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/order-success" element={<OrderSuccessPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/sign-in" element={<Login />} />
    </Routes>
  );
}
