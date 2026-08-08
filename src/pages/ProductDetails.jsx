import { useParams } from "react-router-dom";
import { Heart, ShoppingBag, Plus, Minus } from "lucide-react";
import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="min-h-[60vh] flex items-center justify-center">
          <h1 className="text-3xl font-bold">
            Product not found
          </h1>
        </div>

        <Footer />
      </>
    );
  }

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    if (!selectedColor) {
      alert("Please select a color");
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        selectedSize,
        selectedColor,
      });
    }
  };

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Product Image */}
          <div className="bg-gray-100 rounded-2xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[600px] object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="uppercase tracking-widest text-sm text-gray-500">
              {product.category}
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-5">
              <span className="text-yellow-500">
                ★★★★★
              </span>

              <span className="text-gray-500">
                (24 Reviews)
              </span>
            </div>

            {/* Price */}
            <p className="text-3xl font-bold mt-6">
              ₹{product.price}
            </p>

            {/* Description */}
            <p className="text-gray-600 leading-7 mt-6">
              Discover timeless style with this premium piece
              from the De La Rosa collection. Designed with
              comfort, elegance, and quality in mind.
            </p>

            {/* Size */}
            <div className="mt-8">
              <div className="flex justify-between mb-3">
                <h3 className="font-semibold">
                  Select Size
                </h3>

                <span className="text-sm text-gray-500">
                  Required
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border px-5 py-2 rounded-lg transition ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "hover:bg-black hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="mt-8">
              <div className="flex justify-between mb-3">
                <h3 className="font-semibold">
                  Select Color
                </h3>

                <span className="text-sm text-gray-500">
                  Required
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-5 py-2 rounded-lg border transition ${
                      selectedColor === color
                        ? "bg-black text-white"
                        : "hover:bg-black hover:text-white"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">
                Quantity
              </h3>

              <div className="flex items-center gap-5 border rounded-full w-fit px-4 py-2">

                <button
                  onClick={decreaseQuantity}
                  className="hover:text-gray-500"
                >
                  <Minus size={18} />
                </button>

                <span className="font-semibold min-w-5 text-center">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="hover:text-gray-500"
                >
                  <Plus size={18} />
                </button>

              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-4 rounded-full flex items-center justify-center gap-3 hover:bg-gray-800 transition"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`border p-4 rounded-full transition ${
                  isInWishlist(product.id)
                    ? "bg-black text-white"
                    : "hover:bg-black hover:text-white"
                }`}
              >
                <Heart
                  size={22}
                  fill={
                    isInWishlist(product.id)
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>

            </div>

            {/* Buy Now */}
            <button
              onClick={() => {
                if (!selectedSize || !selectedColor) {
                  alert("Please select a size and color");
                  return;
                }

                handleAddToCart();
              }}
              className="w-full mt-4 border border-black py-4 rounded-full font-semibold hover:bg-black hover:text-white transition"
            >
              Buy Now
            </button>

          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}

export default ProductDetails;