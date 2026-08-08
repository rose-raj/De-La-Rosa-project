import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartDrawer({ open, onClose }) {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <>
      {/* Background Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Cart Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-[420px] bg-white z-50 shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold">
              Your Cart
            </h2>

            <p className="text-sm text-gray-500">
              {cartItems.length} product
              {cartItems.length !== 1 ? "s" : ""}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Products */}
        <div className="p-6 overflow-y-auto h-[65vh]">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag
                size={60}
                strokeWidth={1}
                className="text-gray-400"
              />

              <h3 className="text-xl font-semibold mt-5">
                Your cart is empty
              </h3>

              <p className="text-gray-500 mt-2">
                Discover something beautiful from De La Rosa.
              </p>

              <button
                onClick={onClose}
                className="mt-6 bg-black text-white px-8 py-3 rounded-full"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize || ""}-${item.selectedColor || ""}`}
                  className="flex gap-4 border-b pb-5"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-28 object-cover rounded-lg"
                  />

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {item.category}
                        </p>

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
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() =>
                          removeFromCart(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="text-gray-400 hover:text-red-500"
                        aria-label="Remove product"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Price */}
                    <p className="font-semibold mt-2">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() =>
                          decreaseQuantity(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="border rounded-full p-1 hover:bg-gray-100"
                        aria-label="Decrease quantity"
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
                        aria-label="Increase quantity"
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

        {/* Bottom */}
        {cartItems.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t p-6">
            <div className="flex justify-between text-lg font-semibold">
              <span>Subtotal</span>

              <span>
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Taxes and shipping calculated at checkout.
            </p>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-4 rounded-full mt-5 hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;