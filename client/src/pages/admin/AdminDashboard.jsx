import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Boxes, LayoutDashboard, LogOut, Mail, Settings } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    {
      name: "Overview",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Products",
      path: "/admin/dashboard/products",
      icon: <Boxes size={20} />,
    },
    {
      name: "Settings",
      path: "/admin/dashboard/settings",
      icon: <Settings size={20} />,
    },
    {
      name: "Inquiries",
      path: "/admin/dashboard/inquiries",
      icon: <Mail size={20} />,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <section className="container-custom py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-72 card p-5 h-fit">
          <h2 className="text-2xl font-black text-[#0f5132]">Admin Panel</h2>
          <p className="text-gray-500 text-sm mt-1">ArviWeb CMS</p>

          <nav className="mt-7 space-y-2">
            {links.map((link) => {
              const active = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold ${
                    active
                      ? "bg-[#0f5132] text-white"
                      : "text-gray-700 hover:bg-yellow-50"
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-100 text-red-700 font-black"
          >
            <LogOut size={20} />
            Logout
          </button>
        </aside>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </section>
  );
};

export default AdminDashboard;
