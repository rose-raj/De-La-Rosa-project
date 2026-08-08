import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingBag,
  Truck,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Checkout state
  const [delivery, setDelivery] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate delivery
  const deliveryCharge =
    delivery === "express" ? 199 : subtotal >= 5000 ? 0 : 99;

  // Calculate total
  const total = subtotal + deliveryCharge;

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Place order
  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const newOrderId = `DLR-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    const newOrder = {
      id: newOrderId,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Order Confirmed",
      items: cartItems,
      paymentMethod:
        paymentMethod === "cod"
          ? "Cash on Delivery"
          : paymentMethod === "upi"
          ? "UPI"
          : "Credit / Debit Card",
      delivery:
        delivery === "express"
          ? "Express Delivery"
          : "Standard Delivery",
      total: total,
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("deLaRosaOrders") || "[]"
    );

    localStorage.setItem(
      "deLaRosaOrders",
      JSON.stringify([newOrder, ...existingOrders])
    );

    // Set order information
    setOrderId(newOrderId);
    setOrderPlaced(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Empty cart
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <>
        <Navbar />

        <main className="min-h-[60vh] flex flex-col items-center justify-center px-5">
          <ShoppingBag
            size={70}
            strokeWidth={1}
            className="text-gray-400"
          />

          <h1 className="text-3xl font-bold mt-5">
            Your cart is empty
          </h1>

          <p className="text-gray-500 mt-2">
            Add some products before checking out.
          </p>

          <Link
            to="/shop"
            className="mt-6 bg-black text-white px-8 py-3 rounded-full"
          >
            Continue Shopping
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  // Order confirmation
  if (orderPlaced) {
    return (
      <>
        <Navbar />

        <main className="min-h-[70vh] flex items-center justify-center px-5 py-16">
          <div className="text-center max-w-xl">

            <div className="flex justify-center">
              <div className="bg-green-100 p-5 rounded-full">
                <CheckCircle
                  size={60}
                  className="text-green-600"
                />
              </div>
            </div>

            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mt-8">
              De La Rosa
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-3">
              Order Confirmed!
            </h1>

            <p className="text-gray-600 mt-5 leading-7">
              Thank you for shopping with De La Rosa.
              Your order has been successfully placed.
            </p>

            <div className="border rounded-2xl p-6 mt-8 text-left">

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Order ID
                </span>

                <span className="font-bold">
                  {orderId}
                </span>
              </div>

              <div className="flex justify-between mt-4">
                <span className="text-gray-500">
                  Payment
                </span>

                <span className="font-semibold">
                  {paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : paymentMethod === "upi"
                    ? "UPI"
                    : "Credit / Debit Card"}
                </span>
              </div>

              <div className="flex justify-between mt-4">
                <span className="text-gray-500">
                  Delivery
                </span>

                <span className="font-semibold">
                  {delivery === "express"
                    ? "Express"
                    : "Standard"}
                </span>
              </div>

              <div className="border-t mt-5 pt-5 flex justify-between text-xl font-bold">
                <span>Total</span>

                <span>
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

            </div>

            <p className="text-sm text-gray-500 mt-6">
              Your order has been saved successfully.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">

              <button
                onClick={() => navigate("/orders")}
                className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition"
              >
                View Orders
              </button>

              <button
                onClick={() => navigate("/shop")}
                className="border border-black px-8 py-4 rounded-full hover:bg-gray-100 transition"
              >
                Continue Shopping
              </button>

            </div>

          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 py-12">

        {/* Back */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <div className="mt-8">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            De La Rosa
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">

          {/* LEFT SIDE */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2"
          >

            {/* Delivery Information */}
            <div className="border rounded-2xl p-6 md:p-8">

              <h2 className="text-2xl font-bold">
                Delivery Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone number"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    placeholder="House number, street, area"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="City"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    placeholder="State"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                    placeholder="Pincode"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

              </div>
            </div>

            {/* Delivery Method */}
            <div className="border rounded-2xl p-6 md:p-8 mt-6">

              <div className="flex items-center gap-3">
                <Truck size={24} />

                <h2 className="text-2xl font-bold">
                  Delivery Method
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

                <button
                  type="button"
                  onClick={() => setDelivery("standard")}
                  className={`text-left border rounded-xl p-5 transition ${
                    delivery === "standard"
                      ? "border-black bg-gray-50"
                      : "hover:border-gray-500"
                  }`}
                >
                  <div className="flex justify-between">
                    <span className="font-semibold">
                      Standard Delivery
                    </span>

                    <span className="font-semibold">
                      {subtotal >= 5000 ? "FREE" : "₹99"}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    Delivery within 4–7 business days
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDelivery("express")}
                  className={`text-left border rounded-xl p-5 transition ${
                    delivery === "express"
                      ? "border-black bg-gray-50"
                      : "hover:border-gray-500"
                  }`}
                >
                  <div className="flex justify-between">
                    <span className="font-semibold">
                      Express Delivery
                    </span>

                    <span className="font-semibold">
                      ₹199
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    Delivery within 1–3 business days
                  </p>
                </button>

              </div>
            </div>

            {/* Payment Method */}
            <div className="border rounded-2xl p-6 md:p-8 mt-6">

              <div className="flex items-center gap-3">
                <CreditCard size={24} />

                <h2 className="text-2xl font-bold">
                  Payment Method
                </h2>
              </div>

              <div className="space-y-3 mt-6">

                <button
                  type="button"
                  onClick={() => setPaymentMethod("cod")}
                  className={`w-full flex items-center gap-4 text-left border rounded-xl p-5 transition ${
                    paymentMethod === "cod"
                      ? "border-black bg-gray-50"
                      : "hover:border-gray-500"
                  }`}
                >
                  <Banknote size={22} />

                  <div>
                    <p className="font-semibold">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("upi")}
                  className={`w-full flex items-center gap-4 text-left border rounded-xl p-5 transition ${
                    paymentMethod === "upi"
                      ? "border-black bg-gray-50"
                      : "hover:border-gray-500"
                  }`}
                >
                  <Smartphone size={22} />

                  <div>
                    <p className="font-semibold">
                      UPI
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay securely using UPI
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`w-full flex items-center gap-4 text-left border rounded-xl p-5 transition ${
                    paymentMethod === "card"
                      ? "border-black bg-gray-50"
                      : "hover:border-gray-500"
                  }`}
                >
                  <CreditCard size={22} />

                  <div>
                    <p className="font-semibold">
                      Credit / Debit Card
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay using your card
                    </p>
                  </div>
                </button>

              </div>

              <p className="text-xs text-gray-500 mt-4">
                This is a demo checkout. No real payment
                information is collected or processed.
              </p>

            </div>

            {/* Place Order */}
            <button
              type="submit"
              className="w-full mt-6 bg-black text-white py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition"
            >
              Place Order — ₹{total.toLocaleString("en-IN")}
            </button>

          </form>

          {/* ORDER SUMMARY */}
          <aside className="lg:sticky lg:top-24 h-fit border rounded-2xl p-6">

            <h2 className="text-2xl font-bold">
              Order Summary
            </h2>

            <div className="mt-6 space-y-5">

              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    {item.selectedSize && (
                      <p className="text-sm text-gray-500">
                        Size: {item.selectedSize}
                      </p>
                    )}

                    {item.selectedColor && (
                      <p className="text-sm text-gray-500">
                        Color: {item.selectedColor}
                      </p>
                    )}

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>

                    <p className="font-semibold mt-1">
                      ₹
                      {(item.price * item.quantity).toLocaleString(
                        "en-IN"
                      )}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            <div className="border-t mt-6 pt-5 space-y-3">

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Subtotal
                </span>

                <span>
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Delivery
                </span>

                <span>
                  {deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge}`}
                </span>
              </div>

              <div className="border-t pt-4 flex justify-between text-xl font-bold">
                <span>Total</span>

                <span>
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

            </div>

          </aside>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Checkout;