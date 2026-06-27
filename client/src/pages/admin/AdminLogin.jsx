import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminLogin = () => {
  const { admin, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(form.email, form.password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-custom py-20">
      <div className="max-w-md mx-auto card p-8">
        <div className="h-16 w-16 rounded-full bg-[#0f5132] text-white flex items-center justify-center mx-auto">
          <Lock size={30} />
        </div>

        <h1 className="text-3xl font-black text-center mt-5">Admin Login</h1>
        <p className="text-gray-600 text-center mt-2">
          Login to manage ArviWeb products, settings, and inquiries.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" autoComplete="off">
          <input type="text" autoComplete="username" className="hidden" />
          <input type="password" autoComplete="new-password" className="hidden" />

          <div>
            <label className="font-bold">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="off"
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100 outline-none focus:border-[#0f5132]"
              placeholder="Enter admin email"
              required
            />
          </div>

          <div>
            <label className="font-bold">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100 outline-none focus:border-[#0f5132]"
              placeholder="Enter admin password"
              required
            />
          </div>

          {error && (
            <p className="p-4 rounded-xl bg-red-100 text-red-800 font-bold">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default AdminLogin;
