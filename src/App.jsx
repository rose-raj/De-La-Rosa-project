import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Customize from "./pages/Customize";
import CartDrawer from "./components/CartDrawer";
import { useCart } from "./context/CartContext";

function App() {
  const { isCartOpen, closeCart } = useCart();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/customize" element={<Customize />} />
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />
      </Routes>

      <CartDrawer open={isCartOpen} onClose={closeCart} />
    </BrowserRouter>
  );
}

export default App;