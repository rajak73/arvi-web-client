import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import Admin from "./models/Admin.js";
import SiteSettings from "./models/SiteSettings.js";

dotenv.config();

await connectDB();

const products = [
  {
    name: "Sunflower Oil",
    category: "Refined Oil",
    description: "Light and versatile cooking oil suitable for everyday cooking.",
    healthBenefits: ["Rich in Vitamin E", "Light texture", "Good for daily cooking"],
    usageInfo: "Best for frying, sautéing, and regular home cooking.",
    packSizes: ["1L", "2L", "5L", "15L Tin"],
    image: "https://placehold.co/600x400?text=Sunflower+Oil",
  },
  {
    name: "Groundnut Oil",
    category: "Cooking Oil",
    description: "Traditional cooking oil known for rich aroma and taste.",
    healthBenefits: ["Good flavor", "Suitable for Indian cooking", "Naturally aromatic"],
    usageInfo: "Best for deep frying, curries, and traditional recipes.",
    packSizes: ["1L", "5L", "15L Tin"],
    image: "https://placehold.co/600x400?text=Groundnut+Oil",
  },
  {
    name: "Mustard Oil",
    category: "Cooking Oil",
    description: "Strong flavored oil commonly used in Indian kitchens.",
    healthBenefits: ["Distinct aroma", "Traditional usage", "Suitable for pickles"],
    usageInfo: "Best for pickles, curries, and regional dishes.",
    packSizes: ["1L", "5L"],
    image: "https://placehold.co/600x400?text=Mustard+Oil",
  },
  {
    name: "Rice Bran Oil",
    category: "Refined Oil",
    description: "A mild cooking oil suitable for modern healthy cooking.",
    healthBenefits: ["Light taste", "Good for high-heat cooking", "Balanced cooking oil"],
    usageInfo: "Best for frying, stir-frying, and everyday meals.",
    packSizes: ["1L", "5L", "15L Tin"],
    image: "https://placehold.co/600x400?text=Rice+Bran+Oil",
  },
];

const seedData = async () => {
  try {
    console.log("🌱 Seeding started...");

    const adminExists = await Admin.findOne({ email: process.env.ADMIN_EMAIL });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

      await Admin.create({
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
      });

      console.log("✅ Admin created");
    } else {
      console.log("ℹ️ Admin already exists");
    }

    const settingsExists = await SiteSettings.findOne();

    if (!settingsExists) {
      await SiteSettings.create({
        companyName: "Arvi Edibles",
        adminEmail: process.env.ADMIN_EMAIL,
        phone: "+91 XXXXX XXXXX",
        whatsapp: "+91 XXXXX XXXXX",
        address: "Hyderabad, Telangana",
      });

      console.log("✅ Site settings created");
    } else {
      console.log("ℹ️ Site settings already exists");
    }

    const productCount = await Product.countDocuments();

    if (productCount === 0) {
      await Product.insertMany(products);
      console.log("✅ Starter products inserted");
    } else {
      console.log("ℹ️ Products already exist");
    }

    console.log("✅ Seed completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
};

seedData();
