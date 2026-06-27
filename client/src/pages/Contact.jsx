import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import emailjs from '@emailjs/browser';

const Contact = ({ settings, products }) => {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    productInterest: "",
    quantityRequired: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const selectedProduct = searchParams.get("product");

    if (selectedProduct) {
      setForm((prev) => ({
        ...prev,
        productInterest: selectedProduct,
      }));
    }
  }, [searchParams]);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    const apiUrl = import.meta.env.VITE_ARVIOPS_API_URL;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    let dbSuccess = false;
    let emailSuccess = false;

    // 1. Try saving to ArviOps API
    if (apiUrl) {
      try {
        const res = await fetch(`${apiUrl}/inquiries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        if (res.ok) {
          dbSuccess = true;
        } else {
          console.error("ArviOps API returned an error:", await res.text());
        }
      } catch (err) {
        console.error("Failed to connect to ArviOps API:", err);
      }
    } else {
      console.warn("VITE_ARVIOPS_API_URL is not configured.");
    }

    // 2. Try sending EmailJS notification if configured
    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(serviceId, templateId, form, publicKey);
        emailSuccess = true;
      } catch (err) {
        console.error("Failed to send EmailJS notification:", err);
      }
    } else {
      console.warn("EmailJS is not fully configured.");
    }

    // 3. Evaluate results
    if (dbSuccess && emailSuccess) {
      setSuccess("Thank you! Your inquiry has been submitted. Our team will contact you soon.");
      setForm({ name: "", phone: "", productInterest: "", quantityRequired: "", message: "" });
    } else if (dbSuccess && !emailSuccess) {
      setSuccess("Thank you! Your inquiry has been submitted. Our team will contact you soon.");
      console.log("Inquiry saved. Email notification failed or not configured.");
      setForm({ name: "", phone: "", productInterest: "", quantityRequired: "", message: "" });
    } else if (!dbSuccess && emailSuccess) {
      setSuccess("Your inquiry was sent by email, but could not be saved in our system. Our team has still been notified.");
      setForm({ name: "", phone: "", productInterest: "", quantityRequired: "", message: "" });
    } else {
      setError("Sorry, we could not submit your inquiry. Please try again or contact us directly.");
    }

    setLoading(false);
  };

  return (
    <section className="bg-gradient-to-b from-[#FFFDF5] to-white min-h-screen">
      <div className="container-custom py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-bold text-[#1F7A3A] tracking-widest uppercase text-sm">Contact & Order Inquiry</p>
          <h1 className="text-4xl md:text-5xl font-black mt-3 text-gray-900 leading-tight">
            Let's Discuss Your Requirements
          </h1>
          <p className="text-gray-600 mt-5 text-lg leading-relaxed max-w-2xl mx-auto">
            Whether you need a single carton or a recurring bulk supply, our team is ready to provide you with the best rates and service.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 mt-12 items-start">
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="card p-8 md:p-10 space-y-6 shadow-xl shadow-green-900/5">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Inquiry Form</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#1F7A3A] focus:ring-4 focus:ring-green-50 transition-all bg-gray-50/50"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#1F7A3A] focus:ring-4 focus:ring-green-50 transition-all bg-gray-50/50"
                    placeholder="+91"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Product Interest</label>
                  <select
                    name="productInterest"
                    value={form.productInterest}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#1F7A3A] focus:ring-4 focus:ring-green-50 transition-all bg-gray-50/50 appearance-none"
                  >
                    <option value="">Select a product</option>
                    {products?.map((product) => (
                      <option key={product._id} value={product.name}>
                        {product.name}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Quantity Required</label>
                  <input
                    name="quantityRequired"
                    value={form.quantityRequired}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#1F7A3A] focus:ring-4 focus:ring-green-50 transition-all bg-gray-50/50"
                    placeholder="e.g. 50 Litres / 10 Tins"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Additional Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#1F7A3A] focus:ring-4 focus:ring-green-50 transition-all bg-gray-50/50 resize-none"
                  placeholder="Tell us about your specific requirements, timeline, or business details..."
                />
              </div>

              {success && (
                <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  {success}
                </div>
              )}

              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 font-semibold">
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="w-full py-4 bg-[#1F7A3A] text-white font-bold rounded-xl hover:bg-[#0F5132] transition-colors shadow-lg shadow-green-900/20 disabled:opacity-70">
                {loading ? "Submitting Inquiry..." : "Submit Inquiry"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl p-8 bg-[#0F5132] text-white shadow-xl">
              <h2 className="text-2xl font-bold mb-8">Contact Information</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="text-green-300" size={24} />
                  </div>
                  <div>
                    <p className="text-green-200 text-sm font-semibold mb-1">Call Us</p>
                    <p className="font-bold text-lg">{settings?.phone || "+91 98765 43210"}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MessageCircle className="text-green-300" size={24} />
                  </div>
                  <div>
                    <p className="text-green-200 text-sm font-semibold mb-1">WhatsApp</p>
                    <p className="font-bold text-lg">{settings?.whatsapp || "+91 98765 43210"}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="text-green-300" size={24} />
                  </div>
                  <div>
                    <p className="text-green-200 text-sm font-semibold mb-1">Email</p>
                    <p className="font-bold">{settings?.adminEmail || "sales@arviedibles.com"}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-green-300" size={24} />
                  </div>
                  <div>
                    <p className="text-green-200 text-sm font-semibold mb-1">Office Address</p>
                    <p className="font-bold leading-relaxed">{settings?.address || "Industrial Estate, Hyderabad, Telangana, India"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-8 bg-yellow-50 border-yellow-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">B2B & Retail Distribution</h3>
              <p className="text-gray-700 leading-relaxed text-sm">
                If you are looking to become an official distributor or require regular supplies for your restaurant or retail chain, please mention your company details in the message box.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
