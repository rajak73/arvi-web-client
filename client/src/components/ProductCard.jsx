import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="card overflow-hidden group flex flex-col h-full">
      <div className="relative overflow-hidden">
        <img
          src={product.image || "https://placehold.co/600x400?text=Arvi+Oil"}
          alt={product.name}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur px-3 py-1 text-xs uppercase tracking-widest text-[#0F5132] font-bold rounded-full shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-black text-gray-900 leading-tight mb-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {product.packSizes?.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-2">Available In:</p>
            <div className="flex flex-wrap gap-2">
              {product.packSizes.slice(0, 4).map((size) => (
                <span
                  key={size}
                  className="px-2 py-1 rounded bg-gray-50 text-xs font-semibold text-gray-700 border border-gray-100"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        )}

        {product.healthBenefits?.length > 0 && (
          <div className="mb-6 space-y-1.5">
            {product.healthBenefits.slice(0, 2).map((benefit) => (
              <p key={benefit} className="flex gap-2 text-sm text-gray-600 items-start">
                <CheckCircle size={16} className="text-[#1F7A3A] shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </p>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-gray-50">
          <Link
            to={`/products/${product._id}`}
            className="flex items-center justify-center px-4 py-2.5 rounded-full border border-[#0F5132] text-[#0F5132] font-semibold text-sm transition-colors hover:bg-green-50"
          >
            View Details
          </Link>

          <Link
            to={`/contact?product=${encodeURIComponent(product.name)}`}
            className="flex items-center justify-center px-4 py-2.5 rounded-full bg-[#0F5132] text-white font-semibold text-sm transition-colors hover:bg-[#1F7A3A] shadow-md shadow-green-900/10"
          >
            Inquiry Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
