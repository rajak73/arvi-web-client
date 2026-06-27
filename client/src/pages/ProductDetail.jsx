import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Package, Utensils } from "lucide-react";

const ProductDetail = ({ products }) => {
  const { id } = useParams();

  const product = products.find((item) => item._id === id);

  if (!product) {
    return (
      <section className="container-custom py-20">
        <div className="card p-8 text-center">
          <h1 className="text-3xl font-black">Product not found</h1>
          <Link to="/products" className="btn-primary mt-5">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-custom py-16">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-[#0f5132] font-black mb-8"
      >
        <ArrowLeft size={20} />
        Back to Products
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="card overflow-hidden">
          <img
            src={product.image || "https://placehold.co/900x600?text=Arvi+Oil"}
            alt={product.name}
            className="w-full h-[430px] object-cover bg-yellow-50"
          />
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest text-[#0f5132] font-black">
            {product.category}
          </p>

          <h1 className="text-4xl md:text-5xl font-black mt-3 text-gray-950">
            {product.name}
          </h1>

          <p className="text-gray-600 mt-5 leading-8 text-lg">
            {product.description}
          </p>

          <div className="card p-6 mt-7">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Package className="text-[#0f5132]" />
              Available Pack Sizes
            </h2>

            <div className="flex flex-wrap gap-3 mt-4">
              {product.packSizes?.map((size) => (
                <span
                  key={size}
                  className="px-4 py-2 rounded-full bg-yellow-50 border border-yellow-100 font-bold"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-6 mt-6">
            <h2 className="text-xl font-black flex items-center gap-2">
              <CheckCircle className="text-[#0f5132]" />
              Health Benefits
            </h2>

            <ul className="mt-4 space-y-3 text-gray-700">
              {product.healthBenefits?.map((benefit) => (
                <li key={benefit} className="flex gap-2">
                  <CheckCircle size={18} className="text-[#0f5132] shrink-0 mt-1" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 mt-6">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Utensils className="text-[#0f5132]" />
              Usage Recommendation
            </h2>

            <p className="text-gray-700 mt-4 leading-8">
              {product.usageInfo || "Suitable for everyday cooking."}
            </p>
          </div>

          <Link
            to={`/contact?product=${encodeURIComponent(product.name)}`}
            className="btn-primary mt-7 w-full"
          >
            Send Inquiry for {product.name}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
