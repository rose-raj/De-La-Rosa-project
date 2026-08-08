import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  Package,
  Menu,
  X,
} from "lucide-react";

import SearchModal from "./SearchModal";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">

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

            {/* Customize */}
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
              onClick={() => setSearchOpen(true)}
              className="hover:text-gray-500 transition"
              aria-label="Search"
            >
              <Search size={21} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="hover:text-gray-500 transition"
              aria-label="Wishlist"
            >
              <Heart size={21} />
            </Link>

            {/* Orders */}
            <Link
              to="/orders"
              className="hover:text-gray-500 transition"
              aria-label="Orders"
            >
              <Package size={21} />
            </Link>

            {/* Cart */}
            <Link
              to="/shop"
              className="hover:text-gray-500 transition"
              aria-label="Cart"
            >
              <ShoppingBag size={21} />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {mobileMenu ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden border-t bg-white px-5 py-6">
            <div className="flex flex-col gap-5 font-medium">

              <Link
                to="/"
                onClick={() => setMobileMenu(false)}
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={() => setMobileMenu(false)}
              >
                Shop
              </Link>

              {/* Customize */}
              <Link
                to="/customize"
                onClick={() => setMobileMenu(false)}
              >
                Customize
              </Link>

              <Link
                to="/shop?category=Women"
                onClick={() => setMobileMenu(false)}
              >
                Women
              </Link>

              <Link
                to="/shop?category=Men"
                onClick={() => setMobileMenu(false)}
              >
                Men
              </Link>

              <Link
                to="/shop?category=Kids"
                onClick={() => setMobileMenu(false)}
              >
                Kids
              </Link>

              {/* Mobile Icons */}
              <div className="border-t pt-5 flex flex-col gap-4">

                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenu(false)}
                  className="flex items-center gap-2"
                >
                  <Heart size={19} />
                  Wishlist
                </Link>

                <Link
                  to="/orders"
                  onClick={() => setMobileMenu(false)}
                  className="flex items-center gap-2"
                >
                  <Package size={19} />
                  Orders
                </Link>

                <Link
                  to="/shop"
                  onClick={() => setMobileMenu(false)}
                  className="flex items-center gap-2"
                >
                  <ShoppingBag size={19} />
                  Shopping Cart
                </Link>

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

              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Search Modal */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

export default Navbar;