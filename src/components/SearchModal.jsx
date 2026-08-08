import { useState } from "react";
import { X, Search } from "lucide-react";
import { Link } from "react-router-dom";

import products from "../data/products";

function SearchModal({ open, onClose }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-start justify-center pt-20 px-5">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">
            Search De La Rosa
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-6">
          <div className="flex items-center gap-3 border rounded-full px-5 py-3">
            <Search size={20} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search dresses, shirts, jackets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
              className="w-full outline-none"
            />
          </div>
        </div>

        {/* Results */}
        <div className="px-6 pb-6 max-h-[60vh] overflow-y-auto">

          {searchTerm === "" ? (
            <p className="text-gray-500 text-center py-8">
              Start typing to search for products.
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No products found.
            </p>
          ) : (
            <div className="space-y-4">

              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 transition"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-20 object-cover rounded-lg"
                  />

                  <div>
                    <h3 className="font-semibold">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {product.category}
                    </p>

                    <p className="font-semibold mt-1">
                      ₹{product.price}
                    </p>
                  </div>
                </Link>
              ))}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default SearchModal;