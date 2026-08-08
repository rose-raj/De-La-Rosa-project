import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Shop() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [priceFilter, setPriceFilter] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter products
  let filteredProducts = products.filter((product) => {
    if (category === "All") {
      return true;
    }

    return product.category === category;
  });

  // Price filter
  if (priceFilter === "under5000") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price < 5000
    );
  }

  if (priceFilter === "above5000") {
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= 5000
    );
  }

  // Sorting
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "az") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sort === "za") {
    filteredProducts.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  const clearFilters = () => {
    setCategory("All");
    setSort("featured");
    setPriceFilter("all");
  };

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 py-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              De La Rosa Collection
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2">
              Shop
            </h1>

            <p className="text-gray-500 mt-3">
              Discover pieces made for your style.
            </p>
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setFilterOpen(true)}
            className="md:hidden flex items-center justify-center gap-2 border border-black px-5 py-3 rounded-full"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

        </div>

        {/* Desktop Filters */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-5 border-y py-5 mb-10">

          {/* Categories */}
          <div className="flex items-center gap-3">

            <span className="font-semibold">
              Category:
            </span>

            {["All", "Women", "Men"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2 rounded-full transition ${
                  category === item
                    ? "bg-black text-white"
                    : "border hover:bg-black hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

          {/* Price */}
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="border rounded-full px-5 py-2 outline-none"
          >
            <option value="all">All Prices</option>
            <option value="under5000">Under ₹5,000</option>
            <option value="above5000">₹5,000+</option>
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-full px-5 py-2 outline-none"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="az">Name: A to Z</option>
            <option value="za">Name: Z to A</option>
          </select>

          {/* Clear */}
          <button
            onClick={clearFilters}
            className="text-sm underline hover:text-gray-500"
          >
            Clear Filters
          </button>

        </div>

        {/* Mobile Filter Modal */}
        {filterOpen && (
          <div className="fixed inset-0 z-[90] bg-black/50 flex items-end md:hidden">

            <div className="bg-white w-full rounded-t-3xl p-6">

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  Filters
                </h2>

                <button
                  onClick={() => setFilterOpen(false)}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">

                {/* Category */}
                <div>
                  <h3 className="font-semibold mb-3">
                    Category
                  </h3>

                  <div className="flex gap-3 flex-wrap">
                    {["All", "Women", "Men"].map((item) => (
                      <button
                        key={item}
                        onClick={() => setCategory(item)}
                        className={`px-5 py-2 rounded-full ${
                          category === item
                            ? "bg-black text-white"
                            : "border"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <h3 className="font-semibold mb-3">
                    Price
                  </h3>

                  <select
                    value={priceFilter}
                    onChange={(e) =>
                      setPriceFilter(e.target.value)
                    }
                    className="w-full border rounded-xl px-4 py-3"
                  >
                    <option value="all">
                      All Prices
                    </option>

                    <option value="under5000">
                      Under ₹5,000
                    </option>

                    <option value="above5000">
                      ₹5,000+
                    </option>
                  </select>
                </div>

                {/* Sort */}
                <div>
                  <h3 className="font-semibold mb-3">
                    Sort By
                  </h3>

                  <select
                    value={sort}
                    onChange={(e) =>
                      setSort(e.target.value)
                    }
                    className="w-full border rounded-xl px-4 py-3"
                  >
                    <option value="featured">
                      Featured
                    </option>

                    <option value="low">
                      Price: Low to High
                    </option>

                    <option value="high">
                      Price: High to Low
                    </option>

                    <option value="az">
                      Name: A to Z
                    </option>

                    <option value="za">
                      Name: Z to A
                    </option>
                  </select>
                </div>

                <div className="flex gap-3">

                  <button
                    onClick={clearFilters}
                    className="flex-1 border border-black py-3 rounded-full"
                  >
                    Clear
                  </button>

                  <button
                    onClick={() => setFilterOpen(false)}
                    className="flex-1 bg-black text-white py-3 rounded-full"
                  >
                    Apply Filters
                  </button>

                </div>

              </div>
            </div>
          </div>
        )}

        {/* Product Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-500">
            {filteredProducts.length} products
          </p>
        </div>

        {/* Products */}
        {filteredProducts.length === 0 ? (
          <div className="min-h-[40vh] flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold">
                No products found
              </h2>

              <p className="text-gray-500 mt-2">
                Try changing your filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 bg-black text-white px-6 py-3 rounded-full"
              >
                Clear Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Shop;