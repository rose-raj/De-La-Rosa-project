import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";

function CartDrawer({ open, onClose }) {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!open) {
    return null;
  }

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <>
      {/* Background */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* Side Panel */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b">

          <div>
            <h2 className="text-2xl font-bold">
              Shopping Cart
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {cartItems.length} item
              {cartItems.length !== 1 ? "s" : ""}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={22} />
          </button>

        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">

          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">

              <div className="text-5xl mb-5">
                🛍️
              </div>

              <h3 className="text-xl font-semibold">
                Your cart is empty
              </h3>

              <p className="text-gray-500 mt-2">
                Add something you love.
              </p>

              <button
                onClick={() => {
                  onClose();
                  navigate("/shop");
                }}
                className="mt-6 bg-black text-white px-7 py-3 rounded-full"
              >
                Start Shopping
              </button>

            </div>
          ) : (
            <div className="space-y-6">

              {cartItems.map((item, index) => (

                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${index}`}
                  className="flex gap-4 border-b pb-5"
                >

                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-28 object-cover rounded-lg"
                  />

                  {/* Details */}
                  <div className="flex-1">

                    <div className="flex justify-between gap-3">

                      <h3 className="font-semibold">
                        {item.name}
                      </h3>

                      <button
                        onClick={() =>
                          removeFromCart(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="text-gray-400 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                    {item.selectedSize && (
                      <p className="text-sm text-gray-500 mt-1">
                        Size: {item.selectedSize}
                      </p>
                    )}

                    {item.selectedColor && (
                      <p className="text-sm text-gray-500">
                        Color: {item.selectedColor}
                      </p>
                    )}

                    <p className="font-semibold mt-2">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mt-3">

                      <button
                        onClick={() =>
                          decreaseQuantity(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="border rounded-full p-1 hover:bg-gray-100"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="font-medium">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="border rounded-full p-1 hover:bg-gray-100"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t px-6 py-5">

            <div className="flex justify-between mb-4">

              <span className="text-gray-500">
                Total
              </span>

              <span className="text-xl font-bold">
                ₹{total.toLocaleString("en-IN")}
              </span>

            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              className="w-full mt-3 text-sm text-gray-500 hover:text-black"
            >
              Clear Cart
            </button>

          </div>
        )}

      </div>
    </>
  );
}

export default CartDrawer;