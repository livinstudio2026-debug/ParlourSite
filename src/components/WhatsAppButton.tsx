import { MessageCircle } from "lucide-react";
import { usePreloaderReady } from "./Preloader";
import { whatsappLink, GENERAL_ENQUIRY } from "../config/siteConfig.ts";

/** Floating "Chat on WhatsApp" button — always one tap away on mobile. */
export default function WhatsAppButton() {
  const ready = usePreloaderReady();
  if (!ready) return null;

  return (
    <>
      <a
        className="wa-fab"
        href={whatsappLink(GENERAL_ENQUIRY)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={26} aria-hidden="true" />
        <span className="wa-fab-label">Chat with us</span>
      </a>
      <style>{`
        .wa-fab {
          position: fixed; z-index: 900;
          right: max(16px, env(safe-area-inset-right));
          bottom: max(16px, env(safe-area-inset-bottom));
          display: inline-flex; align-items: center; gap: 10px;
          height: 56px; padding: 0 18px; border-radius: 999px;
          color: #fff; text-decoration: none;
          font-family: 'Jost', sans-serif; font-weight: 500; font-size: .95rem;
          background: linear-gradient(135deg, #25B866, #1c9a54);
          box-shadow: 0 10px 30px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.12) inset;
          animation: waIn .6s cubic-bezier(.22,1,.36,1) both;
          transition: transform .25s;
        }
        @media (hover: hover) { .wa-fab:hover { transform: translateY(-3px); } }
        .wa-fab:focus-visible { outline: 2px solid #D4AF37; outline-offset: 3px; }
        @keyframes waIn { from { opacity: 0; transform: translateY(16px) scale(.9); } to { opacity: 1; transform: none; } }
        /* phones: compact round button */
        @media (max-width: 640px) {
          .wa-fab { width: 56px; padding: 0; justify-content: center; }
          .wa-fab-label { display: none; }
        }
        @media (prefers-reduced-motion: reduce) { .wa-fab { animation: none; } }
      `}</style>
    </>
  );
}
