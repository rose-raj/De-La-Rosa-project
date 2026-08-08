function Categories() {
  const categories = [
    {
      title: "Women",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
    },
    {
      title: "Men",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    },
    {
      title: "Kids",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=500",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-12 px-5">
      <h2 className="text-3xl font-bold text-center mb-10">
        Shop by Category
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((item) => (
          <div
            key={item.title}
            className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-80 w-full object-cover"
            />

            <div className="p-5 text-center bg-white">
              <h3 className="text-xl font-semibold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;