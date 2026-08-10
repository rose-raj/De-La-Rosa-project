import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";

import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    clearCart,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "Cash on Delivery",
  });

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 0 : 0;

  const total = subtotal + shipping;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Place order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Create order
    const newOrder = {
      id: `DLR-${Date.now()}`,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Order Placed",

      items: cartItems.map((item) => ({
        ...item,
      })),

      total: total,

      paymentMethod: formData.paymentMethod,

      delivery: "Standard Delivery",

      customer: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
    };

    // Get existing orders
    const existingOrders = JSON.parse(
      localStorage.getItem("deLaRosaOrders") || "[]"
    );

    // Save new order
    localStorage.setItem(
      "deLaRosaOrders",
      JSON.stringify([
        newOrder,
        ...existingOrders,
      ])
    );

    // Clear cart
    clearCart();

    // Show success
    setOrderPlaced(true);
  };

  // Order success screen
  if (orderPlaced) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-6 py-16">

        <div className="text-center max-w-lg">

          <div className="flex justify-center">
            <CheckCircle
              size={80}
              strokeWidth={1.5}
              className="text-green-600"
            />
          </div>

          <h1 className="text-4xl font-bold mt-6">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-4">
            Thank you for shopping with De La Rosa.
            Your order has been successfully placed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">

            <button
              onClick={() => navigate("/orders")}
              className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
            >
              View My Orders
            </button>

            <button
              onClick={() => navigate("/shop")}
              className="border border-black px-8 py-3 rounded-full hover:bg-black hover:text-white transition"
            >
              Continue Shopping
            </button>

          </div>

        </div>

      </main>
    );
  }

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-bold">
            Your cart is empty
          </h1>

          <p className="text-gray-500 mt-3">
            Add some products before proceeding to checkout.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
          >
            Go to Shop
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      {/* Back */}
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-black transition"
      >
        <ArrowLeft size={18} />
        Continue Shopping
      </Link>

      {/* Heading */}
      <div className="mt-8 mb-10">

        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
          De La Rosa
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mt-2">
          Checkout
        </h1>

        <p className="text-gray-500 mt-3">
          Complete your details to place your order.
        </p>

      </div>

      <form onSubmit={handlePlaceOrder}>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-8">

            {/* Contact Information */}
            <section className="border rounded-2xl p-6">

              <h2 className="text-2xl font-semibold">
                Contact Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    First Name
                  </label>

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                    placeholder="First name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Last Name
                  </label>

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                    placeholder="Last name"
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
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                    placeholder="Phone number"
                  />
                </div>

              </div>

            </section>

            {/* Delivery Address */}
            <section className="border rounded-2xl p-6">

              <h2 className="text-2xl font-semibold">
                Delivery Address
              </h2>

              <div className="space-y-5 mt-6">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black resize-none"
                    placeholder="House number, street, area"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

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
                      className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                      placeholder="City"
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
                      className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                      placeholder="State"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      PIN Code
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      required
                      className="w-full border rounded-lg px-4 py-3 outline-none focus:border-black"
                      placeholder="PIN code"
                    />
                  </div>

                </div>

              </div>

            </section>

            {/* Payment */}
            <section className="border rounded-2xl p-6">

              <h2 className="text-2xl font-semibold">
                Payment Method
              </h2>

              <div className="mt-6 space-y-3">

                <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={
                      formData.paymentMethod ===
                      "Cash on Delivery"
                    }
                    onChange={handleChange}
                  />

                  <div>
                    <p className="font-medium">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>

                </label>

                <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={
                      formData.paymentMethod === "UPI"
                    }
                    onChange={handleChange}
                  />

                  <div>
                    <p className="font-medium">
                      UPI
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay using your UPI app.
                    </p>
                  </div>

                </label>

                <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:bg-gray-50">

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Credit / Debit Card"
                    checked={
                      formData.paymentMethod ===
                      "Credit / Debit Card"
                    }
                    onChange={handleChange}
                  />

                  <div>
                    <p className="font-medium">
                      Credit / Debit Card
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay securely using your card.
                    </p>
                  </div>

                </label>

              </div>

            </section>

          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <div>

            <div className="border rounded-2xl p-6 sticky top-6">

              <h2 className="text-2xl font-semibold">
                Order Summary
              </h2>

              {/* Products */}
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

                      <h3 className="font-medium">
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
                        {(
                          Number(item.price) *
                          item.quantity
                        ).toLocaleString("en-IN")}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

              {/* Price */}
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
                    Shipping
                  </span>

                  <span className="text-green-600">
                    Free
                  </span>
                </div>

                <div className="border-t pt-4 flex justify-between">

                  <span className="text-lg font-semibold">
                    Total
                  </span>

                  <span className="text-2xl font-bold">
                    ₹{total.toLocaleString("en-IN")}
                  </span>

                </div>

              </div>

              {/* Place Order */}
              <button
                type="submit"
                className="w-full mt-6 bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition"
              >
                Place Order
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                By placing your order, you agree to our
                terms and conditions.
              </p>

            </div>

          </div>

        </div>

      </form>

    </main>
  );
}

export default Checkout;