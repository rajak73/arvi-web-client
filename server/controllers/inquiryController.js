import Inquiry from "../models/Inquiry.js";
import SiteSettings from "../models/SiteSettings.js";
import sendEmail from "../utils/sendEmail.js";

export const createInquiry = async (req, res) => {
  const { name, phone, productInterest, quantityRequired, message } = req.body;

  const inquiry = await Inquiry.create({
    name,
    phone,
    productInterest,
    quantityRequired,
    message,
  });

  const settings = await SiteSettings.findOne();
  const adminEmail =
    settings?.adminEmail || process.env.ADMIN_EMAIL || process.env.SMTP_USER;

  if (adminEmail) {
    await sendEmail({
      to: adminEmail,
      subject: "New Product Inquiry - ArviWeb",
      html: `
        <h2>New Product Inquiry</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Product Interest:</b> ${productInterest}</p>
        <p><b>Quantity Required:</b> ${quantityRequired}</p>
        <p><b>Message:</b> ${message || "N/A"}</p>
      `,
    });
  }

  res.status(201).json({
    message: "Inquiry submitted successfully",
    inquiry,
  });
};

export const getInquiries = async (req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
};

export const updateInquiryStatus = async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  if (!inquiry) {
    return res.status(404).json({ message: "Inquiry not found" });
  }

  res.json(inquiry);
};

export const deleteInquiry = async (req, res) => {
  const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

  if (!inquiry) {
    return res.status(404).json({ message: "Inquiry not found" });
  }

  res.json({ message: "Inquiry deleted successfully" });
};
