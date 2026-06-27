import { useEffect, useState } from "react";
import API from "../../api/api";

const ManageSettings = () => {
  const [form, setForm] = useState({
    companyName: "",
    logo: "",
    primaryColor: "#0F5132",
    secondaryColor: "#F4B400",
    adminEmail: "",
    phone: "",
    whatsapp: "",
    address: "",
    heroTitle: "",
    heroSubtitle: "",
    aboutText: "",
    qualityText: "",
  });

  const [message, setMessage] = useState("");

  const loadSettings = async () => {
    const response = await API.get("/settings");
    setForm(response.data);
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const uploadLogo = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setMessage("Uploading logo...");
      const response = await API.post("/upload/image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setForm((prev) => ({
        ...prev,
        logo: response.data.imageUrl,
      }));

      setMessage("Logo uploaded successfully. Click Save Settings to apply.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Logo upload failed.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await API.put("/settings", form);
      setForm(response.data);
      setMessage("Settings updated successfully. Refresh public website to see changes.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Settings update failed.");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-black">Website Settings</h1>
      <p className="text-gray-600 mt-2">
        Update logo, brand colors, contact details, and website content.
      </p>

      {message && (
        <p className="mt-5 p-4 rounded-xl bg-green-100 text-green-800 font-bold">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="card p-6 mt-6 space-y-5">
        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="font-bold">Admin Email</label>
            <input
              name="adminEmail"
              value={form.adminEmail || ""}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
            />
          </div>

          <div>
            <label className="font-bold">Phone</label>
            <input
              name="phone"
              value={form.phone || ""}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
            />
          </div>

          <div>
            <label className="font-bold">WhatsApp</label>
            <input
              name="whatsapp"
              value={form.whatsapp || ""}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
            />
          </div>

          <div>
            <label className="font-bold">Address</label>
            <input
              name="address"
              value={form.address || ""}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
            />
          </div>
        </div>

        <div>
          <label className="font-bold">Hero Title</label>
          <input
            name="heroTitle"
            value={form.heroTitle || ""}
            onChange={handleChange}
            className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
          />
        </div>

        <div>
          <label className="font-bold">Hero Subtitle</label>
          <textarea
            name="heroSubtitle"
            value={form.heroSubtitle || ""}
            onChange={handleChange}
            rows="3"
            className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
          />
        </div>

        <div>
          <label className="font-bold">About Text</label>
          <textarea
            name="aboutText"
            value={form.aboutText || ""}
            onChange={handleChange}
            rows="4"
            className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
          />
        </div>

        <div>
          <label className="font-bold">Quality Text</label>
          <textarea
            name="qualityText"
            value={form.qualityText || ""}
            onChange={handleChange}
            rows="4"
            className="w-full mt-2 px-4 py-3 rounded-xl border border-yellow-100"
          />
        </div>

        <button type="submit" className="btn-primary">
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default ManageSettings;
