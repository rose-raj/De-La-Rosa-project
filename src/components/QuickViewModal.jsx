import { X, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function QuickViewModal({ product, open, onClose }) {
  const { addToCart } = useCart();

  if (!open || !product) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center px-5">
      <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-4xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow hover:bg-gray-100"
        >
          <X size={22} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Image */}
          <div className="h-[450px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="p-8 flex flex-col justify-center">

            <p className="uppercase text-sm tracking-widest text-gray-500">
              {product.category}
            </p>

            <h2 className="text-3xl font-bold mt-3">
              {product.name}
            </h2>

            <p className="text-2xl font-bold mt-5">
              ₹{product.price}
            </p>

            <div className="text-yellow-500 mt-4">
              ★★★★★
              <span className="text-gray-500 text-sm ml-2">
                24 Reviews
              </span>
            </div>

            <p className="text-gray-600 leading-7 mt-6">
              Discover timeless style with this beautiful piece
              from the De La Rosa collection.
            </p>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="mt-8 bg-black text-white py-4 rounded-full flex items-center justify-center gap-3 hover:bg-gray-800 transition"
            >
              <ShoppingBag size={20} />
              Add to Cart
            </button>

            {/* View Details */}
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="mt-3 border border-black py-4 rounded-full text-center hover:bg-black hover:text-white transition"
            >
              View Full Details
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;