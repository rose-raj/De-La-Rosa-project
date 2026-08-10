import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import Footer from "../components/Footer";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-10">
          <Heart size={30} />

          <h1 className="text-4xl font-bold">
            My Wishlist
          </h1>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center text-center">
            <Heart
              size={70}
              strokeWidth={1}
              className="text-gray-400"
            />

            <h2 className="text-2xl font-semibold mt-5">
              Your wishlist is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Save your favorite pieces and find them here.
            </p>

            <Link
              to="/shop"
              className="mt-6 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          /* Wishlist Products */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                {/* Product Image */}
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover"
                  />
                </Link>

                {/* Product Details */}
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

                  {/* Buttons */}
                  <div className="flex gap-2 mt-5">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-black text-white py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-800 transition"
                    >
                      <ShoppingBag size={17} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => toggleWishlist(product)}
                      className="border border-gray-300 p-3 rounded-full hover:bg-gray-100 transition"
                      title="Remove from wishlist"
                    >
                      <Trash2 size={18} />
                    </button>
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

export default Wishlist;