import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    healthBenefits: [{ type: String }],
    usageInfo: { type: String },
    packSizes: [{ type: String }],
    price: { type: String, default: "" },
    showPrice: { type: Boolean, default: false },
    image: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
