import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "../components/ProductCard";

const Products = ({ products }) => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(() => {
    return ["All", ...new Set(products.map((product) => product.category))];
  }, [products]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const searchText = search.toLowerCase();

    const matchesSearch =
      (product.name || "").toLowerCase().includes(searchText) ||
      (product.category || "").toLowerCase().includes(searchText) ||
      (product.description || "").toLowerCase().includes(searchText) ||
      (product.healthBenefits ? product.healthBenefits.join(" ") : "").toLowerCase().includes(searchText) ||
      (product.packSizes ? product.packSizes.join(" ") : "").toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-gradient-to-b from-green-50/50 to-[#FFFDF5] min-h-screen">
      <div className="container-custom py-20">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-bold text-[#1F7A3A] tracking-widest uppercase text-sm">Product Catalog</p>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-gray-900 leading-tight">
            Our Premium Edible Oils
          </h1>
          <p className="text-gray-600 mt-5 text-lg leading-relaxed max-w-2xl mx-auto">
            Explore our diverse range of pure, unadulterated cooking oils. From everyday cooking to traditional deep-frying, we have the perfect healthy choice for you.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mt-12 relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products by name, category, or benefits..."
            className="w-full pl-14 pr-6 py-4 rounded-full border border-gray-200 outline-none focus:border-[#0F5132] focus:ring-4 focus:ring-green-50 bg-white shadow-sm transition-all text-gray-800"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-200 ${
                category === item
                  ? "bg-[#0F5132] text-white shadow-md shadow-green-900/20"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-[#0F5132]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

      <p className="text-center text-gray-500 mt-6 font-semibold">
        Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center mt-12 card p-10 max-w-2xl mx-auto">
          <p className="font-bold text-gray-600 text-lg">No products found matching your search.</p>
        </div>
      )}
      </div>
    </section>
  );
};

export default Products;
