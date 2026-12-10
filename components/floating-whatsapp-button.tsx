import { FaWhatsapp } from "react-icons/fa";
import "./floating-whatsapp-button.module.css";

export default function FloatingWhatsAppButton() {
  return (
    <a
      aria-label="Chat with FEGART on WhatsApp"
      className="fe-whatsapp-float"
      href="https://wa.me/2348105690080"
      rel="noopener noreferrer"
      target="_blank"
    >
      <FaWhatsapp aria-hidden="true" focusable="false" />
      <span>Chat with us</span>
    </a>
  );
}
