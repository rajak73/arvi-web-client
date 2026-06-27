import { useEffect, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import API from "../../api/api";

const ViewInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const loadInquiries = async () => {
    const response = await API.get("/inquiries");
    setInquiries(response.data);
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const filteredInquiries = inquiries.filter((inquiry) => {
    const searchText = search.toLowerCase();

    return (
      inquiry.name?.toLowerCase().includes(searchText) ||
      inquiry.phone?.toLowerCase().includes(searchText) ||
      inquiry.productInterest?.toLowerCase().includes(searchText) ||
      inquiry.quantityRequired?.toLowerCase().includes(searchText) ||
      inquiry.message?.toLowerCase().includes(searchText) ||
      inquiry.status?.toLowerCase().includes(searchText)
    );
  });

  const updateStatus = async (id, status) => {
    await API.put(`/inquiries/${id}/status`, { status });
    setMessage("Inquiry status updated.");
    loadInquiries();
  };

  const deleteInquiry = async (id) => {
    const confirmDelete = window.confirm("Delete this inquiry?");

    if (!confirmDelete) return;

    await API.delete(`/inquiries/${id}`);
    setMessage("Inquiry deleted.");
    loadInquiries();
  };

  return (
    <div>
      <h1 className="text-3xl font-black">Customer Inquiries</h1>
      <p className="text-gray-600 mt-2">
        Search and manage product order inquiries from customers, retailers, and distributors.
      </p>

      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={21} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search inquiry by name, phone, product, quantity, message, or status..."
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-yellow-100 outline-none focus:border-[#0f5132] bg-white"
        />
      </div>

      <p className="text-gray-500 mt-3 font-semibold">
        Showing {filteredInquiries.length} of {inquiries.length} inquiries
      </p>

      {message && (
        <p className="mt-5 p-4 rounded-xl bg-green-100 text-green-800 font-bold">
          {message}
        </p>
      )}

      <div className="space-y-5 mt-8">
        {filteredInquiries.map((inquiry) => (
          <div key={inquiry._id} className="card p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-black">{inquiry.name}</h2>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black ${
                      inquiry.status === "New"
                        ? "bg-blue-100 text-blue-700"
                        : inquiry.status === "Contacted"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {inquiry.status}
                  </span>
                </div>

                <p className="text-gray-600 mt-2">Phone: {inquiry.phone}</p>
                <p className="text-gray-600 mt-1">
                  Product: {inquiry.productInterest}
                </p>
                <p className="text-gray-600 mt-1">
                  Quantity: {inquiry.quantityRequired}
                </p>
                <p className="text-gray-600 mt-3">
                  Message: {inquiry.message || "N/A"}
                </p>
                <p className="text-sm text-gray-400 mt-3">
                  Date: {new Date(inquiry.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="flex flex-col gap-3 min-w-44">
                <select
                  value={inquiry.status}
                  onChange={(event) => updateStatus(inquiry._id, event.target.value)}
                  className="px-4 py-3 rounded-xl border border-yellow-100 font-bold"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Closed">Closed</option>
                </select>

                <button
                  type="button"
                  onClick={() => deleteInquiry(inquiry._id)}
                  className="px-4 py-3 rounded-xl bg-red-100 text-red-700 font-black flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredInquiries.length === 0 && (
          <div className="card p-8 text-center">
            <p className="font-bold text-gray-600">No matching inquiries found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewInquiries;
