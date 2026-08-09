function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-6">
        <div className="max-w-3xl">

          <p className="uppercase tracking-[8px] text-white text-sm mb-4">
            Luxury Collection 2026
          </p>

          <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Timeless Fashion
          </h1>

          <p className="text-gray-200 mt-6 text-lg">
            Discover premium clothing crafted with elegance,
            comfort, and confidence.
          </p>

          <div className="mt-10 flex justify-center gap-5">

            <button
  onClick={() => {
    document.getElementById("featured")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition"
>
  Shop Collection
</button>

            <button className="border border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition">
              Explore
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;