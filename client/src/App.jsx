import { Routes, Route } from "react-router-dom";

import PageSEO from "./components/PageSEO";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Benefits from "./pages/Benefits";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import productsData from "./data/products.json";
import settingsData from "./data/settings.json";

const App = () => {
  return (
    <div
      style={{
        "--primary": settingsData.primaryColor || "#0F5132",
        "--secondary": settingsData.secondaryColor || "#F4B400",
      }}
    >
      <PageSEO settings={settingsData} products={productsData} />

      <Navbar settings={settingsData} />

      <main>
        <Routes>
          <Route path="/" element={<Home settings={settingsData} products={productsData} />} />
          <Route path="/products" element={<Products products={productsData} />} />
          <Route path="/products/:id" element={<ProductDetail products={productsData} />} />
          <Route path="/benefits" element={<Benefits products={productsData} />} />
          <Route path="/about" element={<About settings={settingsData} />} />
          <Route path="/contact" element={<Contact settings={settingsData} products={productsData} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer settings={settingsData} />
      <WhatsAppButton settings={settingsData} />
    </div>
  );
};

export default App;
