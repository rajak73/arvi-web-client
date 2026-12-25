import { Link } from "react-router-dom";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { telHref, whatsappHref } from "../utils/contact";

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
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-green-100">
            <a href={telHref(settings.phone)} className="flex gap-2 hover:text-white">
              <Phone size={18} /> {settings.phone}
            </a>
            <a href={whatsappHref(settings.whatsapp)} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-white">
              <MessageCircle size={18} /> {settings.whatsapp}
            </a>
            <p className="flex gap-2">
              <MapPin size={18} /> {settings.address}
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
