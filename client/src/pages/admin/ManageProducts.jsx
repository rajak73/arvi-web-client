import { useEffect, useState } from "react";
import { Edit, Plus, Search, Trash2, X } from "lucide-react";
import API from "../../api/api";

const emptyForm = {
  name: "",
  category: "",
  description: "",
  healthBenefits: "",
  usageInfo: "",
  packSizes: "",
  price: "",
  showPrice: false,
  image: "",
  isActive: true,
};

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const loadProducts = async () => {
    const response = await API.get("/products?admin=true");
    setProducts(response.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase();
    
    const healthStr = Array.isArray(product.healthBenefits) ? product.healthBenefits.join(" ") : "";
    const packStr = Array.isArray(product.packSizes) ? product.packSizes.join(" ") : "";

    return (
      product.name?.toLowerCase().includes(searchText) ||
      product.category?.toLowerCase().includes(searchText) ||
      product.description?.toLowerCase().includes(searchText) ||
      healthStr.toLowerCase().includes(searchText) ||
      packStr.toLowerCase().includes(searchText)
    );
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const uploadProductImage = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setMessage("Uploading image...");
      const response = await API.post("/upload/image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setForm((prev) => ({
        ...prev,
        image: response.data.imageUrl,
      }));

      setMessage("Image uploaded successfully.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Image upload failed.");
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setShowForm(true);

    setForm({
      name: product.name || "",
      category: product.category || "",
      description: product.description || "",
      healthBenefits: Array.isArray(product.healthBenefits) ? product.healthBenefits.join(", ") : "",
      usageInfo: product.usageInfo || "",
      packSizes: Array.isArray(product.packSizes) ? product.packSizes.join(", ") : "",
      price: product.price || "",
      showPrice: product.showPrice || false,
      image: product.image || "",
      isActive: product.isActive,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      healthBenefits: form.healthBenefits
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      packSizes: form.packSizes
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, payload);
        setMessage("Product updated successfully.");
      } else {
        await API.post("/products", payload);
        setMessage("Product added successfully.");
      }

      resetForm();
      loadProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Product save failed.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) return;

    await API.delete(`/products/${id}`);
    setMessage("Product deleted successfully.");
    loadProducts();
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black">Manage Products</h1>
          <p className="text-gray-600 mt-2">
            Search, add, edit, delete, and update edible oil product details.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="btn-primary"
        >
          <Plus size={20} className="mr-2" />
          Add Product
        </button>
      </div>

      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={21} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search product to edit/delete by name, category, benefits, or pack size..."
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-yellow-100 outline-none focus:border-[#0f5132] bg-white"
        />
      </div>

      <p className="text-gray-500 mt-3 font-semibold">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {message && (
        <p className="mt-5 p-4 rounded-xl bg-green-100 text-green-800 font-bold">
          {message}
        </p>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-6 mt-6 space-y-5">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black">
              {editingId ? "Edit Product" : "Add Product"}
            </h2>

            <button type="button" onClick={resetForm}>
              <X />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="font-bold">Product Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
                placeholder="Example: Sunflower Oil"
              />
            </div>

            <div>
              <label className="font-bold">Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
                placeholder="Example: Refined Oil"
              />
            </div>

            <div>
              <label className="font-bold">Pack Sizes</label>
              <input
                name="packSizes"
                value={form.packSizes}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
                placeholder="1L, 5L, 15L Tin"
              />
            </div>

            <div>
              <label className="font-bold">Product Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={uploadProductImage}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100 bg-white"
              />

              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                className="w-full mt-3 px-4 py-3 rounded-xl border border-yellow-100"
                placeholder="Image URL will appear here"
              />

              {form.image && (
                <img
                  src={form.image}
                  alt="Product preview"
                  className="mt-3 h-28 w-full object-cover rounded-xl border"
                />
              )}
            </div>

            <div>
              <label className="font-bold">Price Optional</label>
              <input
                name="price"
                value={form.price}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
                placeholder="₹120 / litre"
              />
            </div>

            <div className="flex items-center gap-5 mt-8">
              <label className="flex items-center gap-2 font-bold">
                <input
                  type="checkbox"
                  name="showPrice"
                  checked={form.showPrice}
                  onChange={handleChange}
                />
                Show Price
              </label>

              <label className="flex items-center gap-2 font-bold">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                />
                Active
              </label>
            </div>
          </div>

          <div>
            <label className="font-bold">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
            />
          </div>

          <div>
            <label className="font-bold">Health Benefits</label>
            <input
              name="healthBenefits"
              value={form.healthBenefits}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
              placeholder="Rich in Vitamin E, Light texture, Good for daily cooking"
            />
          </div>

          <div>
            <label className="font-bold">Usage Information</label>
            <textarea
              name="usageInfo"
              value={form.usageInfo}
              onChange={handleChange}
              rows="3"
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
            />
          </div>

          <button type="submit" className="btn-primary">
            {editingId ? "Update Product" : "Save Product"}
          </button>
        </form>
      )}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
        {filteredProducts.map((product) => (
          <div key={product._id} className="card overflow-hidden">
            <img
              src={product.image || "https://placehold.co/600x400?text=Product"}
              alt={product.name}
              className="h-44 w-full object-cover bg-yellow-50"
            />

            <div className="p-5">
              <p className="text-xs font-black text-[#0f5132] uppercase">
                {product.category}
              </p>
              <h2 className="text-xl font-black mt-1">{product.name}</h2>
              <p className="text-gray-600 mt-2 line-clamp-2">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {product.packSizes?.map((size) => (
                  <span
                    key={size}
                    className="px-2 py-1 rounded-full bg-yellow-50 text-xs font-bold"
                  >
                    {size}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-sm font-bold">
                Status:{" "}
                <span className={product.isActive ? "text-green-700" : "text-red-700"}>
                  {product.isActive ? "Active" : "Inactive"}
                </span>
              </p>

              <div className="flex gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => handleEdit(product)}
                  className="flex-1 px-4 py-2 rounded-xl bg-blue-100 text-blue-700 font-black flex items-center justify-center gap-2"
                >
                  <Edit size={17} />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(product._id)}
                  className="flex-1 px-4 py-2 rounded-xl bg-red-100 text-red-700 font-black flex items-center justify-center gap-2"
                >
                  <Trash2 size={17} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="card p-8 text-center mt-8">
          <p className="font-bold text-gray-600">No matching products found.</p>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
