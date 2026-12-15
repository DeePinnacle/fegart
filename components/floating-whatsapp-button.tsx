import { FaWhatsapp } from "react-icons/fa";
import { createWhatsAppLink } from "@/config/contact";
import "./floating-whatsapp-button.module.css";

export default function FloatingWhatsAppButton() {
  return (
    <a
      aria-label="Chat with FEGART on WhatsApp"
      className="fe-whatsapp-float"
      href={createWhatsAppLink()}
      rel="noopener noreferrer"
      target="_blank"
    >
      <FaWhatsapp aria-hidden="true" focusable="false" />
      <span>Chat with us</span>
    </a>
  );
}
