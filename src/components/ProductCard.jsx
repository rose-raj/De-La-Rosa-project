import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
    });
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">

      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
      </Link>

      {/* Product Information */}
      <div className="p-5">

        <p className="text-sm text-gray-500 uppercase">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold mt-2 hover:underline">
            {product.name}
          </h3>
        </Link>

        <p className="text-xl font-bold mt-3">
          ₹{product.price}
        </p>

        {/* Add To Cart */}
        <button
          onClick={handleAddToCart}
          className="w-full mt-5 bg-black text-white py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-800 transition"
        >
          <ShoppingBag size={18} />
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;