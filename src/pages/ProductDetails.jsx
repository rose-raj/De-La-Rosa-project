import { useParams } from "react-router-dom";
import { Heart, ShoppingBag, Plus, Minus } from "lucide-react";
import { useState } from "react";

import Footer from "../components/Footer";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { addToCart, openCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  if (!product) {
    return (
      <>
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

  addToCart({
    ...product,
    selectedSize,
    selectedColor,
    quantity,
  });

  // Open shopping cart after adding
  openCart();
};
  return (
    <>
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

            <div className="flex items-center gap-2 mt-5">
              <span className="text-yellow-500">★★★★★</span>
              <span className="text-gray-500">(24 Reviews)</span>
            </div>

            <p className="text-3xl font-bold mt-6">
              ₹{product.price}
            </p>

            <p className="text-gray-600 leading-7 mt-6">
              Discover timeless style with this premium piece
              from the De La Rosa collection.
            </p>

            {/* Size */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">
                Select Size
              </h3>

              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border px-5 py-2 rounded-lg ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : ""
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">
                Select Color
              </h3>

              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`border px-5 py-2 rounded-lg ${
                      selectedColor === color
                        ? "bg-black text-white"
                        : ""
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
                <button onClick={decreaseQuantity}>
                  <Minus size={18} />
                </button>

                <span>{quantity}</span>

                <button onClick={increaseQuantity}>
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white py-4 rounded-full flex items-center justify-center gap-3"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className="border p-4 rounded-full"
              >
                <Heart size={22} />
              </button>

            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ProductDetails;