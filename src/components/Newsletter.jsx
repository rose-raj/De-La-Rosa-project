function Newsletter() {
  return (
    <section className="py-20 bg-black text-white text-center">

      <h2 className="text-4xl font-bold">
        Join Our Newsletter
      </h2>

      <p className="mt-4 text-gray-300">
        Be the first to know about new collections and exclusive offers.
      </p>

      <div className="mt-8 flex justify-center gap-3 flex-wrap">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-5 py-3 rounded-full text-black w-80"
        />

        <button className="bg-white text-black px-6 py-3 rounded-full hover:bg-gray-200">
          Subscribe
        </button>
      </div>

    </section>
  );
}

export default Newsletter;