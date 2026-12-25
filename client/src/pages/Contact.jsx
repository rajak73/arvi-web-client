import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { telHref, whatsappHref } from "../utils/contact";

const inquiryText = (form) =>
  [
    `Inquiry from ${form.name} (${form.phone})`,
    `Product: ${form.productInterest}`,
    `Quantity: ${form.quantityRequired}`,
    form.message,
  ]
    .filter(Boolean)
    .join("\n");

const Contact = ({ settings, products }) => {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get("product");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    productInterest: productParam || "",
    quantityRequired: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [failed, setFailed] = useState(false);

  // Pre-select the product from ?product=... and follow later changes of the
  // query string (adjusting state during render instead of in an effect).
  const [lastProductParam, setLastProductParam] = useState(productParam);
  if (productParam !== lastProductParam) {
    setLastProductParam(productParam);
    if (productParam) {
      setForm((prev) => ({ ...prev, productInterest: productParam }));
    }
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
    setSuccess("");
    setFailed(false);

    const apiUrl = import.meta.env.VITE_ARVIOPS_API_URL;
    let dbSuccess = false;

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

    if (dbSuccess) {
      setSuccess("Thank you! Your inquiry has been submitted. Our team will contact you soon.");
      setForm({ name: "", phone: "", productInterest: "", quantityRequired: "", message: "" });
    } else {
      setFailed(true);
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

              {failed && (
                <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800">
                  <p className="font-semibold">Sorry, we could not submit your inquiry online.</p>
                  <p className="mt-1 text-sm">Send it on WhatsApp instead: your details are already filled in.</p>
                  <a
                    href={whatsappHref(settings.whatsapp, inquiryText(form))}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1F7A3A] text-white font-bold hover:bg-[#0F5132]"
                  >
                    <MessageCircle size={18} /> Send on WhatsApp
                  </a>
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
                {[
                  { Icon: Phone, label: "Call Us", value: settings.phone, href: telHref(settings.phone) },
                  {
                    Icon: MessageCircle,
                    label: "WhatsApp",
                    value: settings.whatsapp,
                    href: whatsappHref(settings.whatsapp, `Hi ${settings.companyName}, I have an inquiry.`),
                  },
                  { Icon: Mail, label: "Email", value: settings.adminEmail, href: `mailto:${settings.adminEmail}` },
                  { Icon: MapPin, label: "Office Address", value: settings.address },
                ].map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Icon className="text-green-300" size={24} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-green-200 text-sm font-semibold mb-1">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="font-bold text-lg break-words hover:text-green-200 underline-offset-4 hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="font-bold leading-relaxed">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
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
