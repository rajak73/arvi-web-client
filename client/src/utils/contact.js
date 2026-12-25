// Contact links built from src/data/settings.json (phone and whatsapp with country code).
export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const whatsappHref = (number, text) =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
