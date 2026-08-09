import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Upload, ShoppingBag } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function Customize() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Product modal
  const [productModal, setProductModal] = useState(false);

  // Customization
  const [product, setProduct] = useState("Custom T-Shirt");
  const [fabric, setFabric] = useState("Cotton");
  const [print, setPrint] = useState("No Print");

  // User customization
  const [customText, setCustomText] = useState("");
  const [textColor, setTextColor] = useState("black");
  const [uploadedImage, setUploadedImage] = useState(null);

  // Products
  const products = {
    "Custom T-Shirt": 1499,
    "Custom Shirt": 2499,
    "Custom Hoodie": 2999,
    "Custom Jacket": 3999,
  };

  // Fabrics
  const fabrics = [
    "Cotton",
    "Linen",
    "Silk",
    "Denim",
  ];

  // Prints
  const prints = [
    "No Print",
    "Floral Print",
    "Abstract Print",
    "Minimal Print",
    "Custom Image",
  ];

  // Upload image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setUploadedImage(imageUrl);
    setPrint("Custom Image");
  };

  // Remove image
  const removeImage = () => {
    setUploadedImage(null);
    setPrint("No Print");
  };

  // Add customized product to cart
  const handleAddToCart = () => {
    const customizedProduct = {
      id: `custom-${Date.now()}`,
      name: product,
      category: "Customized",
      price: products[product],

      image:
        uploadedImage ||
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",

      selectedSize: "Custom",
      selectedColor: "Custom",

      selectedFabric: fabric,
      selectedPrint: print,
      customText: customText,
      customImage: uploadedImage,
    };

    addToCart(customizedProduct);

    navigate("/checkout");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-5 py-10 md:py-14">

        <div className="max-w-6xl mx-auto">

          {/* ================= PAGE HEADER ================= */}

          <div className="text-center mb-10">

            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              De La Rosa
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2">
              Customize Your Style
            </h1>

            <p className="text-gray-500 mt-3">
              Design your own unique outfit.
            </p>

          </div>


          {/* ================= CUSTOMIZER ================= */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">


            {/* ================================================= */}
            {/* LEFT SIDE - LIVE PREVIEW */}
            {/* ================================================= */}

            <div className="bg-white border rounded-2xl p-5 md:p-8">

              <div className="flex items-center justify-between mb-5">

                <h2 className="text-xl font-bold">
                  Live Preview
                </h2>

                <span className="text-sm text-gray-500">
                  {product}
                </span>

              </div>


              {/* ================= CLOTHING MOCKUP ================= */}

              <div className="relative h-[500px] bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">

                {/* Clothing */}

                <div className="relative">

                  {/* T-SHIRT */}

                  {product === "Custom T-Shirt" && (
                    <svg
                      width="330"
                      height="400"
                      viewBox="0 0 330 400"
                      className="drop-shadow-xl"
                    >
                      {/* Shirt */}
                      <path
                        d="
                          M95 40
                          L25 90
                          L65 155
                          L100 135
                          L100 360
                          L230 360
                          L230 135
                          L265 155
                          L305 90
                          L235 40
                          L190 20
                          C180 45 150 45 140 20
                          Z
                        "
                        fill={
                          fabric === "Denim"
                            ? "#4b6584"
                            : fabric === "Linen"
                            ? "#e8dfc8"
                            : fabric === "Silk"
                            ? "#d8c2d8"
                            : "#ffffff"
                        }
                        stroke="#d1d1d1"
                        strokeWidth="3"
                      />

                      {/* Neck */}
                      <path
                        d="M140 20 C150 45 180 45 190 20"
                        fill="none"
                        stroke="#c5c5c5"
                        strokeWidth="5"
                      />
                    </svg>
                  )}


                  {/* SHIRT */}

                  {product === "Custom Shirt" && (
                    <svg
                      width="330"
                      height="400"
                      viewBox="0 0 330 400"
                      className="drop-shadow-xl"
                    >

                      <path
                        d="
                          M100 45
                          L30 95
                          L65 165
                          L100 145
                          L100 360
                          L230 360
                          L230 145
                          L265 165
                          L300 95
                          L230 45
                          L195 25
                          L135 25
                          Z
                        "
                        fill={
                          fabric === "Denim"
                            ? "#4b6584"
                            : fabric === "Linen"
                            ? "#e8dfc8"
                            : fabric === "Silk"
                            ? "#ddd0df"
                            : "#ffffff"
                        }
                        stroke="#d1d1d1"
                        strokeWidth="3"
                      />

                      {/* Shirt opening */}

                      <line
                        x1="165"
                        y1="35"
                        x2="165"
                        y2="350"
                        stroke="#c5c5c5"
                        strokeWidth="3"
                      />

                      {/* Buttons */}

                      <circle cx="165" cy="100" r="4" />
                      <circle cx="165" cy="145" r="4" />
                      <circle cx="165" cy="190" r="4" />
                      <circle cx="165" cy="235" r="4" />

                    </svg>
                  )}


                  {/* HOODIE */}

                  {product === "Custom Hoodie" && (
                    <svg
                      width="340"
                      height="420"
                      viewBox="0 0 340 420"
                      className="drop-shadow-xl"
                    >

                      <path
                        d="
                          M110 70
                          L30 115
                          L65 190
                          L100 170
                          L100 375
                          L240 375
                          L240 170
                          L275 190
                          L310 115
                          L230 70
                          L205 45
                          L135 45
                          Z
                        "
                        fill={
                          fabric === "Denim"
                            ? "#4b6584"
                            : fabric === "Linen"
                            ? "#ddd4bd"
                            : fabric === "Silk"
                            ? "#c9b9ce"
                            : "#e5e5e5"
                        }
                        stroke="#c8c8c8"
                        strokeWidth="3"
                      />

                      {/* Hood */}

                      <path
                        d="
                          M135 45
                          C125 5 215 5 205 45
                        "
                        fill="none"
                        stroke="#c8c8c8"
                        strokeWidth="8"
                      />

                      {/* Pocket */}

                      <path
                        d="
                          M120 285
                          Q170 320 220 285
                          L210 335
                          L130 335
                          Z
                        "
                        fill="none"
                        stroke="#c8c8c8"
                        strokeWidth="3"
                      />

                    </svg>
                  )}


                  {/* JACKET */}

                  {product === "Custom Jacket" && (
                    <svg
                      width="340"
                      height="420"
                      viewBox="0 0 340 420"
                      className="drop-shadow-xl"
                    >

                      <path
                        d="
                          M100 45
                          L30 100
                          L65 175
                          L100 150
                          L100 375
                          L240 375
                          L240 150
                          L275 175
                          L310 100
                          L240 45
                          L200 25
                          L140 25
                          Z
                        "
                        fill={
                          fabric === "Denim"
                            ? "#4b6584"
                            : fabric === "Linen"
                            ? "#d8cfb8"
                            : fabric === "Silk"
                            ? "#b9abbc"
                            : "#d9d9d9"
                        }
                        stroke="#bdbdbd"
                        strokeWidth="3"
                      />

                      <line
                        x1="170"
                        y1="35"
                        x2="170"
                        y2="375"
                        stroke="#aaa"
                        strokeWidth="3"
                      />

                    </svg>
                  )}


                  {/* ================= CUSTOM IMAGE ================= */}

                  {uploadedImage && (
                    <img
                      src={uploadedImage}
                      alt="Custom design"
                      className="absolute object-contain"
                      style={{
                        width: "100px",
                        height: "100px",
                        left: "115px",
                        top: "150px",
                        mixBlendMode: "multiply",
                      }}
                    />
                  )}


                  {/* ================= CUSTOM TEXT ================= */}

                  {customText && (
                    <div
                      className="absolute font-bold text-center pointer-events-none"
                      style={{
                        left: "105px",
                        top: "265px",
                        width: "120px",
                        color: textColor,
                        fontSize: "16px",
                        wordBreak: "break-word",
                      }}
                    >
                      {customText}
                    </div>
                  )}

                </div>

              </div>


              {/* Preview Information */}

              <div className="mt-5 text-center">

                <p className="text-sm text-gray-500">
                  Your changes appear here instantly.
                </p>

              </div>

            </div>


            {/* ================================================= */}
            {/* RIGHT SIDE - CUSTOMIZATION */}
            {/* ================================================= */}

            <div className="bg-white border rounded-2xl p-5 md:p-8">

              <h2 className="text-2xl font-bold mb-7">
                Customize
              </h2>


              {/* ================= PRODUCT ================= */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  1. Choose Your Product
                </label>

                <button
                  type="button"
                  onClick={() => setProductModal(true)}
                  className="w-full border rounded-xl px-4 py-3 flex justify-between items-center hover:border-black transition"
                >

                  <span>
                    {product}
                  </span>

                  <span className="text-gray-500">
                    ₹{products[product].toLocaleString("en-IN")}
                  </span>

                </button>

              </div>


              {/* ================= FABRIC ================= */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  2. Choose Fabric
                </label>

                <div className="grid grid-cols-2 gap-3">

                  {fabrics.map((item) => (

                    <button
                      key={item}
                      type="button"
                      onClick={() => setFabric(item)}
                      className={`border rounded-xl py-3 transition ${
                        fabric === item
                          ? "bg-black text-white border-black"
                          : "hover:border-black"
                      }`}
                    >
                      {item}
                    </button>

                  ))}

                </div>

              </div>


              {/* ================= PRINT ================= */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  3. Choose Your Print
                </label>

                <div className="grid grid-cols-2 gap-3">

                  {prints.map((item) => (

                    <button
                      key={item}
                      type="button"
                      onClick={() => setPrint(item)}
                      className={`border rounded-xl py-3 transition ${
                        print === item
                          ? "bg-black text-white border-black"
                          : "hover:border-black"
                      }`}
                    >
                      {item}
                    </button>

                  ))}

                </div>

              </div>


              {/* ================= UPLOAD ================= */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  4. Upload Your Own Print
                </label>

                <label className="border border-dashed rounded-xl p-5 flex items-center justify-center gap-3 cursor-pointer hover:bg-gray-50 transition">

                  <Upload size={20} />

                  <span>
                    {uploadedImage
                      ? "Change Image"
                      : "Upload Image"}
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                </label>


                {uploadedImage && (

                  <div className="mt-3 flex items-center gap-3">

                    <img
                      src={uploadedImage}
                      alt="Uploaded design"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />

                    <div>

                      <p className="text-sm font-medium">
                        Design uploaded
                      </p>

                      <button
                        type="button"
                        onClick={removeImage}
                        className="text-sm text-red-500 mt-1"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                )}

              </div>


              {/* ================= TEXT ================= */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  5. Add Custom Text
                </label>

                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter your text"
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:border-black"
                />


                {/* Text Colors */}

                <div className="flex items-center gap-3 mt-3">

                  <span className="text-sm text-gray-500">
                    Text color:
                  </span>

                  <button
                    type="button"
                    onClick={() => setTextColor("black")}
                    className="w-7 h-7 rounded-full bg-black border-2 border-gray-300"
                  />

                  <button
                    type="button"
                    onClick={() => setTextColor("red")}
                    className="w-7 h-7 rounded-full bg-red-500 border-2 border-gray-300"
                  />

                  <button
                    type="button"
                    onClick={() => setTextColor("blue")}
                    className="w-7 h-7 rounded-full bg-blue-500 border-2 border-gray-300"
                  />

                  <button
                    type="button"
                    onClick={() => setTextColor("white")}
                    className="w-7 h-7 rounded-full bg-white border-2 border-gray-400"
                  />

                </div>

              </div>


              {/* ================= SUMMARY ================= */}

              <div className="border-t pt-5 mb-6">

                <div className="flex justify-between mb-2">

                  <span className="text-gray-500">
                    Product
                  </span>

                  <span>
                    {product}
                  </span>

                </div>


                <div className="flex justify-between mb-2">

                  <span className="text-gray-500">
                    Fabric
                  </span>

                  <span>
                    {fabric}
                  </span>

                </div>


                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Print
                  </span>

                  <span>
                    {print}
                  </span>

                </div>


                <div className="border-t mt-4 pt-4 flex justify-between text-xl font-bold">

                  <span>
                    Total
                  </span>

                  <span>
                    ₹{products[product].toLocaleString("en-IN")}
                  </span>

                </div>

              </div>


              {/* ================= ADD TO CART ================= */}

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition"
              >

                <ShoppingBag size={20} />

                Add to Cart

              </button>

            </div>

          </div>

        </div>

      </main>


      {/* ================================================= */}
      {/* PRODUCT MODAL */}
      {/* ================================================= */}

      {productModal && (

        <div
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center px-5"
          onClick={() => setProductModal(false)}
        >

          <div
            className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Choose Your Product
              </h2>

              <button
                type="button"
                onClick={() => setProductModal(false)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X size={22} />
              </button>

            </div>


            {/* Product Cards */}

            <div className="grid grid-cols-2 gap-4">

              {Object.entries(products).map(
                ([name, price]) => (

                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setProduct(name);
                      setProductModal(false);
                    }}
                    className={`border rounded-xl p-4 text-left hover:border-black transition ${
                      product === name
                        ? "border-black ring-1 ring-black"
                        : ""
                    }`}
                  >

                    <div className="h-28 bg-gray-100 rounded-lg flex items-center justify-center text-5xl">

                      {name === "Custom T-Shirt" && "👕"}

                      {name === "Custom Shirt" && "👔"}

                      {name === "Custom Hoodie" && "🧥"}

                      {name === "Custom Jacket" && "🧥"}

                    </div>


                    <h3 className="font-semibold mt-3">
                      {name}
                    </h3>

                    <p className="text-gray-500 mt-1">
                      ₹{price.toLocaleString("en-IN")}
                    </p>

                  </button>

                )
              )}

            </div>

          </div>

        </div>

      )}

      <Footer />
    </>
  );
}

export default Customize;