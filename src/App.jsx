import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Customize from "./pages/Customize";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import Account from "./pages/Account";
import Profile from "./pages/Profile";
import Address from "./pages/Address";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import ProtectedRoute from "./components/ProtectedRoute";

import { useCart } from "./context/CartContext";

function App() {
  const { isCartOpen, closeCart } = useCart();

  return (
    <BrowserRouter>

      {/* ONE NAVBAR */}
      <Navbar />

      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop />} />

        <Route
          path="/customize"
          element={<Customize />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>

          <Route
            path="/account"
            element={<Account />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/address"
            element={<Address />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

        </Route>

      </Routes>

      {/* Cart Side Panel */}
      <CartDrawer
        open={isCartOpen}
        onClose={closeCart}
      />

    </BrowserRouter>
  );
}

export default App;