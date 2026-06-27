import { useEffect, useState } from "react";
import { Boxes, Mail, Settings } from "lucide-react";
import API from "../../api/api";

const AdminOverview = () => {
  const [stats, setStats] = useState({
    products: 0,
    inquiries: 0,
    companyName: "Arvi Edibles",
  });

  const loadStats = async () => {
    try {
      const [productsResponse, inquiriesResponse, settingsResponse] =
        await Promise.all([
          API.get("/products?admin=true"),
          API.get("/inquiries"),
          API.get("/settings"),
        ]);

      setStats({
        products: productsResponse.data.length,
        inquiries: inquiriesResponse.data.length,
        companyName: settingsResponse.data.companyName,
      });
    } catch (error) {
      console.error("Stats loading failed", error);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-black">Dashboard Overview</h1>
      <p className="text-gray-600 mt-2">
        Manage products, website settings, and customer inquiries.
      </p>

      <div className="grid md:grid-cols-3 gap-5 mt-8">
        <div className="card p-6">
          <Boxes className="text-[#0f5132]" size={34} />
          <p className="text-gray-500 mt-4">Total Products</p>
          <h2 className="text-4xl font-black">{stats.products}</h2>
        </div>

        <div className="card p-6">
          <Mail className="text-[#0f5132]" size={34} />
          <p className="text-gray-500 mt-4">Total Inquiries</p>
          <h2 className="text-4xl font-black">{stats.inquiries}</h2>
        </div>

        <div className="card p-6">
          <Settings className="text-[#0f5132]" size={34} />
          <p className="text-gray-500 mt-4">Company</p>
          <h2 className="text-2xl font-black">{stats.companyName}</h2>
        </div>
      </div>

      <div className="card p-6 mt-8">
        <h2 className="text-xl font-black">Admin Rules</h2>
        <ul className="text-gray-600 mt-4 space-y-2">
          <li>• Use Products section to add, edit, or delete oils.</li>
          <li>• Use Settings section to update logo, colors, phone, WhatsApp, and address.</li>
          <li>• Use Inquiries section to track customer/distributor requests.</li>
          <li>• Do not add payment, cart, customer login, or inventory here.</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminOverview;
