import { Factory, HeartHandshake, ShieldCheck, Leaf, Target, History } from "lucide-react";

const About = ({ settings }) => {
  return (
    <section className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-900 to-[#0F5132] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599557436336-1e0e84ec10f1?auto=format&fit=crop&w=1200&q=80')] opacity-10 object-cover bg-center" />
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            Our Story, Our Promise
          </h1>
          <p className="text-xl text-green-100 leading-relaxed">
            {settings?.aboutText ||
              "Arvi Edibles was founded with a single mission: to bring uncompromised purity and health to every kitchen. We believe that good food starts with great ingredients."}
          </p>
        </div>
      </div>

      <div className="container-custom py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#F4B400] blur-3xl opacity-20 rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=900&q=80"
              alt="Quality oil manufacturing facility"
              className="relative z-10 rounded-3xl shadow-2xl h-[500px] w-full object-cover border-4 border-white"
            />
          </div>

          <div className="space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-[#1F7A3A] font-bold text-sm uppercase tracking-widest mb-6">
                <History size={16} /> Our Heritage
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-6">
                Rooted in Tradition, Built for the Future
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-4">
                What started as a localized effort to source pure cooking oil has grown into a trusted brand serving households, restaurants, and retail distributors across the region.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                We bridge the gap between traditional extraction methods and modern, hygienic refining processes to ensure that every drop of oil retains its natural goodness.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
              <div>
                <h4 className="font-bold text-gray-900 text-xl mb-2 flex items-center gap-2">
                  <Target className="text-[#1F7A3A]" size={20} /> Mission
                </h4>
                <p className="text-gray-600">To deliver 100% adulteration-free, nutritious edible oils to every consumer.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-xl mb-2 flex items-center gap-2">
                  <Leaf className="text-[#1F7A3A]" size={20} /> Vision
                </h4>
                <p className="text-gray-600">To become the most trusted FMCG brand for culinary health and sustainability.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mt-32 mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">Our Core Pillars</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-10 text-center hover:bg-green-50/50 transition-colors">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <HeartHandshake className="text-[#1F7A3A]" size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">Founding Values</h3>
            <p className="text-gray-600 leading-relaxed">
              Integrity, transparency, and an unwavering commitment to customer well-being form the foundation of our business relationships.
            </p>
          </div>

          <div className="card p-10 text-center hover:bg-green-50/50 transition-colors">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="text-[#1F7A3A]" size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">Quality Standards</h3>
            <p className="text-gray-600 leading-relaxed">
              {settings?.qualityText ||
                "Strict adherence to food safety norms. Every batch undergoes rigorous lab testing before it reaches the market."}
            </p>
          </div>

          <div className="card p-10 text-center hover:bg-green-50/50 transition-colors">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Factory className="text-[#1F7A3A]" size={40} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">Process & Sourcing</h3>
            <p className="text-gray-600 leading-relaxed">
              From hand-picking the best seeds to automated, hygienic bottling, our supply chain is designed to preserve freshness and nutrition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
