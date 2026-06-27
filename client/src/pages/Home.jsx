import { Link } from "react-router-dom";
import { ArrowRight, Leaf, ShieldCheck, Truck, CheckCircle2 } from "lucide-react";
import ProductCard from "../components/ProductCard";

const Home = ({ settings, products }) => {
  const featuredProducts = products?.slice(0, 3) || [];

  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-[#FFFDF5] -z-10" />
        <div className="container-custom py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-[#0F5132] font-semibold mb-6">
              <Leaf size={16} /> <span>100% Pure & Natural</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
              {settings?.heroTitle || "Premium Quality Edible Oils for Healthier Living"}
            </h1>

            <p className="text-lg text-gray-600 mt-6 leading-relaxed max-w-xl">
              {settings?.heroSubtitle ||
                "Arvi Edibles manufactures and supplies the finest cooking oils. From pure groundnut to refined sunflower, we bring health and taste to every meal."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link to="/products" className="btn-primary">
                Explore Our Range <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Request a Quote
              </Link>
            </div>
            
            <div className="mt-10 flex items-center gap-6 text-sm font-semibold text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#1F7A3A]" size={20} /> ISO Certified
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-[#1F7A3A]" size={20} /> 100% Adulteration Free
              </div>
            </div>
          </div>

          <div className="relative lg:ml-auto w-full max-w-lg">
            <div className="absolute inset-0 bg-[#F4B400] blur-3xl opacity-20 rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=80"
              alt="Arvi Edibles premium cooking oil"
              className="relative z-10 rounded-2xl shadow-2xl w-full h-[500px] object-cover object-center border-4 border-white"
            />
          </div>
        </div>
      </section>

      <section className="container-custom py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[#1F7A3A] font-bold tracking-wider uppercase text-sm">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-black mt-2 text-gray-900">Uncompromising Quality Standard</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-8 text-center group">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1F7A3A] transition-colors">
              <Leaf className="text-[#1F7A3A] group-hover:text-white transition-colors" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Finest Ingredients</h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              We source only the highest grade seeds and raw materials directly from trusted local farmers.
            </p>
          </div>

          <div className="card p-8 text-center group">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1F7A3A] transition-colors">
              <ShieldCheck className="text-[#1F7A3A] group-hover:text-white transition-colors" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Hygienic Processing</h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              State-of-the-art multi-stage refining process ensuring zero contamination and maximum purity.
            </p>
          </div>

          <div className="card p-8 text-center group">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1F7A3A] transition-colors">
              <Truck className="text-[#1F7A3A] group-hover:text-white transition-colors" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Reliable Supply Chain</h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              Timely fulfillment for both small retail shops and large B2B distributors nationwide.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#1F7A3A] font-bold tracking-wider uppercase text-sm">Product Range</p>
              <h2 className="text-3xl md:text-4xl font-black mt-2 text-gray-900">
                Featured Edible Oils
              </h2>
            </div>
            <Link to="/products" className="btn-primary">
              View Entire Catalog
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          
          {featuredProducts.length === 0 && (
            <p className="text-center text-gray-500">Products are currently being updated.</p>
          )}
        </div>
      </section>

      <section className="container-custom py-20">
        <div className="relative rounded-3xl overflow-hidden bg-[#0F5132] text-white shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599557436336-1e0e84ec10f1?auto=format&fit=crop&w=1200&q=80')] opacity-10 object-cover bg-center" />
          <div className="relative p-10 md:p-16 grid md:grid-cols-2 gap-8 items-center z-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                Partner with us for bulk commercial supply.
              </h2>
              <p className="text-green-100 mt-4 text-lg leading-relaxed">
                Whether you run a restaurant chain, a retail network, or a food manufacturing unit, we guarantee consistent quality and competitive pricing.
              </p>
            </div>

            <div className="md:text-right">
              <Link to="/contact" className="inline-flex items-center justify-center bg-[#F4B400] text-gray-900 font-bold px-8 py-4 rounded-full hover:bg-yellow-400 transition-colors shadow-lg">
                Send Trade Inquiry <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
