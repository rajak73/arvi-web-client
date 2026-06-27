import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, html }) => {
  try {
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      process.env.SMTP_USER === "your_email@gmail.com"
    ) {
      console.log("SMTP not configured. Email skipped.");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"ArviWeb Inquiry" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    return true;
  } catch (error) {
    console.error("Email error:", error.message);
    return false;
  }
};

export default sendEmail;
