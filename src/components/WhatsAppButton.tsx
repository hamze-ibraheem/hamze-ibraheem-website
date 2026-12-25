import { MessageCircle } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export function WhatsAppButton() {
  return (
    <a
      href={personalInfo.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-4 py-3 rounded-full shadow-[0_0_25px_rgba(16,185,129,0.45)] hover:shadow-[0_0_32px_rgba(16,185,129,0.7)] transition-all duration-300 hover:scale-105 group"
    >
      <MessageCircle size={20} className="shrink-0" />
      <span className="text-xs uppercase tracking-wider hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
