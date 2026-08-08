

import { Truck, ShieldCheck, RotateCcw } from "lucide-react";



function WhyChooseUs() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-12">
          Why Choose De La Rosa
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <Truck className="mx-auto mb-4" size={40} />
            <h3 className="font-bold text-xl">Free Shipping</h3>
            <p className="text-gray-600 mt-3">
              Free delivery on all premium orders.
            </p>
          </div>

          <div>
            <ShieldCheck className="mx-auto mb-4" size={40} />
            <h3 className="font-bold text-xl">Secure Payments</h3>
            <p className="text-gray-600 mt-3">
              100% safe and encrypted checkout.
            </p>
          </div>

          <div>
            <RotateCcw className="mx-auto mb-4" size={40} />
            <h3 className="font-bold text-xl">Easy Returns</h3>
            <p className="text-gray-600 mt-3">
              Hassle-free returns within 30 days.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;