import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedCollection from "../components/FeaturedCollections";
import CustomizeSection from "../pages/Customize";
import Categories from "../components/Categories";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div id="featured">
  <FeaturedCollection />
</div>
      
      <Categories />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}

export default Home;