import { Link } from "react-router-dom";
import { Phone, MapPin, MessageCircle } from "lucide-react";

const Footer = ({ settings }) => {
  return (
    <footer className="bg-[#0f5132] text-white mt-20">
      <div className="container-custom py-12 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-black">
            {settings?.companyName || "Arvi Edibles"}
          </h3>
          <p className="text-green-100 mt-3">
            Quality edible oils for homes, retailers, and distributors.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4">Pages</h4>
          <div className="flex flex-col gap-2 text-green-100">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/benefits">Benefits</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin/login" className="text-green-300 text-sm mt-2 opacity-60 hover:opacity-100">Admin Login</Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-green-100">
            <p className="flex gap-2">
              <Phone size={18} /> {settings?.phone || "+91 XXXXX XXXXX"}
            </p>
            <p className="flex gap-2">
              <MessageCircle size={18} /> {settings?.whatsapp || "+91 XXXXX XXXXX"}
            </p>
            <p className="flex gap-2">
              <MapPin size={18} /> {settings?.address || "Hyderabad, Telangana"}
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4">Order Inquiry</h4>
          <p className="text-green-100 mb-4">
            Interested in bulk or retail supply? Send your requirement.
          </p>
          <Link to="/contact" className="btn-secondary">
            Send Inquiry
          </Link>
        </div>
      </div>

      <div className="border-t border-green-700 py-5 text-center text-green-100 text-sm">
        © {new Date().getFullYear()} {settings?.companyName || "Arvi Edibles"}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
