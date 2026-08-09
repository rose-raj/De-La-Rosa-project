import { useState } from "react";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import QuickViewModal from "./QuickViewModal";

function ProductCard({ product }) {
  const { addToCart, openCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    openCart();
  };

  return (
    <>
      <div className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition duration-300">

        {/* Product Image */}
        <div className="relative overflow-hidden">

          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full object-cover group-hover:scale-110 transition duration-500"
            />
          </Link>

          {/* Product Icons */}
          <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition">

            {/* Wishlist */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-2 rounded-full shadow transition ${
                isInWishlist(product.id)
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }`}
              aria-label="Add to wishlist"
            >
              <Heart
                size={18}
                fill={
                  isInWishlist(product.id)
                    ? "currentColor"
                    : "none"
                }
              />
            </button>

            {/* Quick View */}
            <button
              onClick={() => setQuickViewOpen(true)}
              className="bg-white text-black p-2 rounded-full shadow hover:bg-gray-100"
              aria-label="Quick view"
            >
              <Eye size={18} />
            </button>

          </div>
        </div>

        {/* Product Information */}
        <div className="p-6">

          <p className="text-gray-400 uppercase text-sm">
            {product.category}
          </p>

          <Link to={`/product/${product.id}`}>
            <h3 className="text-xl font-semibold mt-2 hover:underline">
              {product.name}
            </h3>
          </Link>

          <p className="text-2xl font-bold mt-3">
            ₹{product.price}
          </p>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="mt-6 w-full bg-black text-white py-3 rounded-full flex justify-center items-center gap-2 hover:bg-gray-900 transition"
          >
            <ShoppingBag size={18} />
            Add to Cart
          </button>

        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}

export default ProductCard;