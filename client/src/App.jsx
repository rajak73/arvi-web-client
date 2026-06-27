import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import API from "./api/api";

import PageSEO from "./components/PageSEO";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Benefits from "./pages/Benefits";
import About from "./pages/About";
import Contact from "./pages/Contact";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOverview from "./pages/admin/AdminOverview";
import ManageProducts from "./pages/admin/ManageProducts";
import ManageSettings from "./pages/admin/ManageSettings";
import ViewInquiries from "./pages/admin/ViewInquiries";

const App = () => {
  const [settings, setSettings] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadWebsiteData = async () => {
    try {
      const [settingsResponse, productsResponse] = await Promise.all([
        API.get("/settings"),
        API.get("/products"),
      ]);

      setSettings(settingsResponse.data);
      setProducts(productsResponse.data);
    } catch (error) {
      console.error("Failed to load website data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWebsiteData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <div className="text-center">
          <div className="h-16 w-16 rounded-full border-4 border-[#0f5132] border-t-transparent animate-spin mx-auto" />
          <p className="font-black text-[#0f5132] mt-4">Loading ArviWeb...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        "--primary": settings?.primaryColor || "#0F5132",
        "--secondary": settings?.secondaryColor || "#F4B400",
      }}
    >
      <PageSEO settings={settings} products={products} />

      <Navbar settings={settings} />

      <main>
        <Routes>
          <Route path="/" element={<Home settings={settings} products={products} />} />
          <Route path="/products" element={<Products products={products} />} />
          <Route path="/products/:id" element={<ProductDetail products={products} />} />
          <Route path="/benefits" element={<Benefits products={products} />} />
          <Route path="/about" element={<About settings={settings} />} />
          <Route
            path="/contact"
            element={<Contact settings={settings} products={products} />}
          />

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="settings" element={<ManageSettings />} />
            <Route path="inquiries" element={<ViewInquiries />} />
          </Route>
        </Routes>
      </main>

      <Footer settings={settings} />
    </div>
  );
};

export default App;
