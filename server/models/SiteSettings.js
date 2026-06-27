import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    companyName: { type: String, default: "Arvi Edibles" },
    logo: { type: String, default: "" },
    primaryColor: { type: String, default: "#0F5132" },
    secondaryColor: { type: String, default: "#F4B400" },
    adminEmail: { type: String, default: "" },
    phone: { type: String, default: "" },
    whatsapp: { type: String, default: "" },
    address: { type: String, default: "Hyderabad, Telangana" },
    heroTitle: {
      type: String,
      default: "Pure, Trusted & Quality Edible Oils",
    },
    heroSubtitle: {
      type: String,
      default:
        "Arvi Edibles manufactures and supplies quality cooking oils for families, retailers, and distributors.",
    },
    aboutText: {
      type: String,
      default:
        "Arvi Edibles is an edible oils company focused on quality, purity, and customer trust.",
    },
    qualityText: {
      type: String,
      default:
        "We focus on hygienic sourcing, careful processing, and consistent quality standards.",
    },
  },
  { timestamps: true }
);

const SiteSettings = mongoose.model("SiteSettings", siteSettingsSchema);

export default SiteSettings;
