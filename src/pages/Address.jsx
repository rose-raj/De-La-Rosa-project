import React from "react";
import { useNavigate } from "react-router-dom";

function Address() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">

        <p className="text-sm tracking-[0.3em] text-gray-500 mb-3">
          DE LA ROSA
        </p>

        <h1 className="text-4xl font-bold mb-2">
          My Address
        </h1>

        <p className="text-gray-500 mb-8">
          Manage your delivery address.
        </p>

        <div className="bg-white border border-gray-300 rounded-2xl p-6">

          <h2 className="text-xl font-semibold mb-6">
            Delivery Address
          </h2>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

            <input
              type="text"
              placeholder="House / Street"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

            <input
              type="text"
              placeholder="City"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

            <input
              type="text"
              placeholder="State"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

            <input
              type="text"
              placeholder="PIN Code"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />

          </div>

          <div className="flex gap-4 mt-6">

            <button
              className="bg-black text-white px-6 py-3 rounded-lg"
              onClick={() => alert("Address saved!")}
            >
              Save Address
            </button>

            <button
              className="border border-gray-400 px-6 py-3 rounded-lg"
              onClick={() => navigate("/account")}
            >
              Back to Account
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Address;