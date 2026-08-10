import { Link } from "react-router-dom";
import {
  X,
  User,
  Heart,
  Package,
  ShoppingBag,
  LogOut,
} from "lucide-react";

import { useCart } from "../context/CartContext";

function SidePanel({ open, onClose }) {
  const { totalItems, openCart } = useCart();

  const handleCartClick = () => {
    onClose();
    openCart();
  };

  const handleLogout = () => {
    localStorage.removeItem("deLaRosaUser");
    localStorage.removeItem("user");
    onClose();
    window.location.href = "/";
  };

  return (
    <>
      {/* Background Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={onClose}
        />
      )}

      {/* Side Panel */}
      <aside
        className={`fixed top-0 right-0 h-full w-[320px] max-w-[85vw] bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                De La Rosa
              </p>

              <h2 className="text-2xl font-bold mt-1">
                My Account
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Main Links */}
          <div className="flex-1 px-6 py-6 overflow-y-auto">

            <div className="flex flex-col">

              {/* Profile */}
              <Link
                to="/profile"
                onClick={onClose}
                className="flex items-center gap-4 py-4 border-b hover:text-gray-500 transition"
              >
                <User size={21} />
                <div>
                  <p className="font-medium">
                    My Profile
                  </p>
                  <p className="text-sm text-gray-500">
                    View your profile
                  </p>
                </div>
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                onClick={onClose}
                className="flex items-center gap-4 py-4 border-b hover:text-gray-500 transition"
              >
                <Heart size={21} />
                <div>
                  <p className="font-medium">
                    Wishlist
                  </p>
                  <p className="text-sm text-gray-500">
                    Your saved items
                  </p>
                </div>
              </Link>

              {/* Orders */}
              <Link
                to="/orders"
                onClick={onClose}
                className="flex items-center gap-4 py-4 border-b hover:text-gray-500 transition"
              >
                <Package size={21} />
                <div>
                  <p className="font-medium">
                    My Orders
                  </p>
                  <p className="text-sm text-gray-500">
                    View your orders
                  </p>
                </div>
              </Link>

              {/* Cart */}
              <button
                onClick={handleCartClick}
                className="w-full flex items-center gap-4 py-4 border-b text-left hover:text-gray-500 transition"
              >
                <ShoppingBag size={21} />

                <div className="flex-1">
                  <p className="font-medium">
                    Shopping Cart
                  </p>

                  <p className="text-sm text-gray-500">
                    {totalItems === 0
                      ? "Your cart is empty"
                      : `${totalItems} item${
                          totalItems > 1 ? "s" : ""
                        } in your cart`}
                  </p>
                </div>

                {totalItems > 0 && (
                  <span className="bg-black text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Account */}
              <Link
                to="/account"
                onClick={onClose}
                className="flex items-center gap-4 py-4 border-b hover:text-gray-500 transition"
              >
                <User size={21} />

                <div>
                  <p className="font-medium">
                    Account Settings
                  </p>

                  <p className="text-sm text-gray-500">
                    Manage your account
                  </p>
                </div>
              </Link>

            </div>

          </div>

          {/* Logout */}
          <div className="px-6 py-5 border-t">

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-full hover:bg-black hover:text-white hover:border-black transition"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>

        </div>
      </aside>
    </>
  );
}

export default SidePanel;