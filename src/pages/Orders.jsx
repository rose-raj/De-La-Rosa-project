import { Link } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Orders() {
  const orders = JSON.parse(
    localStorage.getItem("deLaRosaOrders") || "[]"
  );

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-5 py-12">

        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            De La Rosa
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            My Orders
          </h1>

          <p className="text-gray-500 mt-3">
            View your previous De La Rosa orders.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="min-h-[45vh] flex flex-col items-center justify-center text-center">

            <div className="bg-gray-100 p-5 rounded-full">
              <Package
                size={50}
                strokeWidth={1.5}
              />
            </div>

            <h2 className="text-2xl font-bold mt-6">
              No orders yet
            </h2>

            <p className="text-gray-500 mt-2">
              Your completed orders will appear here.
            </p>

            <Link
              to="/shop"
              className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
            >
              Start Shopping
            </Link>

          </div>
        ) : (
          <div className="space-y-6 mt-10">

            {orders.map((order) => (
              <div
                key={order.id}
                className="border rounded-2xl p-6"
              >

                {/* Order Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-5">

                  <div>
                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <h2 className="font-bold text-lg">
                      {order.id}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Order Date
                    </p>

                    <p className="font-medium">
                      {order.date}
                    </p>
                  </div>

                  <div>
                    <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                      {order.status}
                    </span>
                  </div>

                </div>

                {/* Products */}
                <div className="mt-6 space-y-5">

                  {order.items.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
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
                          Quantity: {item.quantity}
                        </p>

                        <p className="font-semibold mt-1">
                          ₹
                          {(
                            item.price * item.quantity
                          ).toLocaleString("en-IN")}
                        </p>

                      </div>

                    </div>
                  ))}

                </div>

                {/* Order Footer */}
                <div className="border-t mt-6 pt-5">

                  <div className="flex flex-col md:flex-row md:justify-between gap-3">

                    <div>
                      <p className="text-sm text-gray-500">
                        Payment Method
                      </p>

                      <p className="font-medium">
                        {order.paymentMethod}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Delivery
                      </p>

                      <p className="font-medium">
                        {order.delivery}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Total
                      </p>

                      <p className="text-xl font-bold">
                        ₹{order.total.toLocaleString("en-IN")}
                      </p>
                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Orders;