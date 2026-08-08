function Testimonials() {
  const reviews = [
    {
      name: "Sophia",
      review:
        "Absolutely love the quality! The clothes feel premium and fit perfectly.",
    },
    {
      name: "Emma",
      review:
        "Fast delivery and amazing customer service. I'll definitely shop again.",
    },
    {
      name: "Olivia",
      review:
        "The designs are elegant and unique. My favorite fashion store!",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="text-yellow-500 text-xl mb-3">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-700">
                "{item.review}"
              </p>

              <h4 className="font-bold mt-5">
                — {item.name}
              </h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;