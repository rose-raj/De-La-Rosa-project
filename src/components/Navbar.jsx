import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Package,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react";

import SearchModal from "./SearchModal";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const {
    totalItems,
    openCart,
  } = useCart();

  const {
    user,
    isLoggedIn,
    logout,
  } = useAuth();

  const handleLogout = () => {
    logout();
    setMobileMenu(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-30 bg-white border-b">

        <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">

          {/* Mobile Menu Button */}
          <button
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            className="md:hidden"
          >
            {mobileMenu ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl md:text-3xl font-serif font-bold tracking-wide"
          >
            De La Rosa
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 font-medium">

            <li>
              <Link
                to="/"
                className="hover:text-gray-500 transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/shop"
                className="hover:text-gray-500 transition"
              >
                Shop
              </Link>
            </li>

            <li>
              <Link
                to="/customize"
                className="hover:text-gray-500 transition"
              >
                Customize
              </Link>
            </li>

            <li>
              <Link
                to="/shop?category=Women"
                className="hover:text-gray-500 transition"
              >
                Women
              </Link>
            </li>

            <li>
              <Link
                to="/shop?category=Men"
                className="hover:text-gray-500 transition"
              >
                Men
              </Link>
            </li>

            <li>
              <Link
                to="/shop?category=Kids"
                className="hover:text-gray-500 transition"
              >
                Kids
              </Link>
            </li>

          </ul>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-5">

            {/* Search */}
            <button
              onClick={() =>
                setSearchOpen(true)
              }
              className="hover:text-gray-500 transition"
              aria-label="Search"
            >
              <Search size={21} />
            </button>

            {/* Account */}
            <Link
              to={
                isLoggedIn
                  ? "/account"
                  : "/login"
              }
              className="hover:text-gray-500 transition"
              aria-label="My Account"
              title={
                isLoggedIn
                  ? user?.name
                  : "Login"
              }
            >
              <User size={21} />
            </Link>

            {/* Orders */}
            {isLoggedIn && (
              <Link
                to="/orders"
                className="hover:text-gray-500 transition"
                aria-label="Orders"
              >
                <Package size={21} />
              </Link>
            )}

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative hover:text-gray-500 transition"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={21} />

              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

          </div>

        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden border-t bg-white px-5 py-6">

            <div className="flex flex-col gap-5 font-medium">

              <Link
                to="/"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Shop
              </Link>

              <Link
                to="/customize"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Customize
              </Link>

              <Link
                to="/shop?category=Women"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Women
              </Link>

              <Link
                to="/shop?category=Men"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Men
              </Link>

              <Link
                to="/shop?category=Kids"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Kids
              </Link>

              {/* Mobile Account */}
              <div className="border-t pt-5 flex flex-col gap-4">

                <Link
                  to={
                    isLoggedIn
                      ? "/account"
                      : "/login"
                  }
                  onClick={() =>
                    setMobileMenu(false)
                  }
                  className="flex items-center gap-2"
                >
                  <User size={19} />

                  {isLoggedIn
                    ? "My Account"
                    : "Login"}
                </Link>

                {isLoggedIn && (
                  <>
                    <Link
                      to="/orders"
                      onClick={() =>
                        setMobileMenu(false)
                      }
                      className="flex items-center gap-2"
                    >
                      <Package size={19} />
                      Orders
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-left"
                    >
                      <LogOut size={19} />
                      Logout
                    </button>
                  </>
                )}

                {/* Search */}
                <button
                  onClick={() => {
                    setSearchOpen(true);
                    setMobileMenu(false);
                  }}
                  className="flex items-center gap-2 text-left"
                >
                  <Search size={19} />
                  Search
                </button>

                {/* Cart */}
                <button
                  onClick={() => {
                    openCart();
                    setMobileMenu(false);
                  }}
                  className="flex items-center gap-2 text-left"
                >
                  <ShoppingBag size={19} />
                  Shopping Cart

                  {totalItems > 0 && (
                    <span className="bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </button>

              </div>

            </div>

          </div>
        )}

      </nav>

      <SearchModal
        open={searchOpen}
        onClose={() =>
          setSearchOpen(false)
        }
      />
    </>
  );
}

export default Navbar;