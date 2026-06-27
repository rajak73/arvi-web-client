import { CheckCircle, Utensils, Droplet, HeartPulse } from "lucide-react";

const Benefits = ({ products }) => {
  return (
    <section className="bg-gradient-to-b from-[#FFFDF5] to-green-50/30 min-h-screen">
      <div className="container-custom py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-bold text-[#1F7A3A] tracking-widest uppercase text-sm">Health & Usage Guide</p>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-gray-900 leading-tight">
            Discover the Power of Pure Oils
          </h1>
          <p className="text-gray-600 mt-5 text-lg leading-relaxed">
            Every oil has a unique nutritional profile and ideal cooking temperature. Learn how to pair our oils with your culinary needs for maximum health benefits.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {products?.map((product) => (
            <div key={product._id} className="card p-8 group flex flex-col h-full bg-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Droplet size={120} />
              </div>
              
              <div className="relative z-10 flex-1">
                <span className="inline-block px-3 py-1 bg-green-50 text-[#1F7A3A] font-bold text-xs uppercase tracking-widest rounded-full mb-4">
                  {product.category}
                </span>
                <h2 className="text-3xl font-black text-gray-900 mb-6">{product.name}</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="font-black text-lg flex items-center gap-2 mb-4 text-gray-800">
                      <HeartPulse className="text-[#1F7A3A]" size={22} />
                      Health Benefits
                    </h3>
                    <ul className="space-y-3">
                      {product.healthBenefits?.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                          <CheckCircle className="text-[#F4B400] shrink-0 mt-1" size={18} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                      {!product.healthBenefits?.length && (
                        <li className="text-gray-500 italic">Information coming soon.</li>
                      )}
                    </ul>
                  </div>

                  <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100/50 mt-auto">
                    <h3 className="font-black text-lg flex items-center gap-2 mb-3 text-gray-800">
                      <Utensils className="text-[#1F7A3A]" size={22} />
                      Ideal Usage
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {product.usageInfo || "Perfect for everyday cooking, sautéing, and light frying."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {(!products || products.length === 0) && (
            <div className="col-span-full text-center text-gray-500 py-10">
              Health benefit information is currently being updated.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
