import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = ({ settings }) => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Benefits", path: "/benefits" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-yellow-100">
      <div className="container-custom py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          {settings?.logo ? (
            <img
              src={settings.logo}
              alt={`${settings.companyName || "Arvi Edibles"} logo`}
              className="h-12 w-12 rounded-full object-cover"
            />
          ) : (
            <div className="h-12 w-12 rounded-full bg-[#0f5132] text-white flex items-center justify-center font-black">
              AE
            </div>
          )}

          <div>
            <p className="font-black text-xl text-[#0f5132]">
              {settings?.companyName || "Arvi Edibles"}
            </p>
            <p className="text-xs text-gray-500">Quality Edible Oils</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-semibold ${
                  isActive ? "text-[#0f5132]" : "text-gray-700 hover:text-[#0f5132]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </nav>

        <button
          type="button"
          className="md:hidden text-[#0f5132]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-yellow-100">
          <div className="container-custom py-4 flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="font-semibold text-gray-700"
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
