import { MessageCircle } from "lucide-react";
import { whatsappHref } from "../utils/contact";

const WhatsAppButton = ({ settings }) => (
  <a
    href={whatsappHref(settings.whatsapp, `Hi ${settings.companyName}, I'd like to place an order.`)}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/30 transition-transform hover:scale-105"
  >
    <MessageCircle size={26} />
  </a>
);

export default WhatsAppButton;
