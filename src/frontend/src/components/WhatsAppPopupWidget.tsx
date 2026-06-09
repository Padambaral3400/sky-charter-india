import {
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER,
  getWhatsAppUrl,
} from "@/utils/whatsapp";
import { MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

const DISMISS_KEY = "skycharter_whatsapp_dismissed";
const POPUP_DELAY_MS = 30000;

interface WhatsAppPopupWidgetProps {
  message?: string;
}

export function WhatsAppPopupWidget({ message }: WhatsAppPopupWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(DISMISS_KEY);
    if (dismissed === "true") return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setHasInteracted(true);
    sessionStorage.setItem(DISMISS_KEY, "true");
  };

  const handleOpenChat = () => {
    setHasInteracted(true);
    sessionStorage.setItem(DISMISS_KEY, "true");
    const url = getWhatsAppUrl(message ?? DEFAULT_WHATSAPP_MESSAGE);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setHasInteracted(true);
    } else {
      setIsOpen(true);
      setHasInteracted(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* Chat Card */}
      {isOpen && (
        <div
          data-ocid="whatsapp.popup_card"
          className="w-80 rounded-xl overflow-hidden shadow-2xl border border-[#D4AF37]/20"
          style={{
            background: "linear-gradient(180deg, #1a1a1a 0%, #111111 100%)",
            animation: "fadeInUp 0.4s ease-out",
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-4 flex items-center justify-between"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#25D366" }}
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[#070707] font-ui font-bold text-sm leading-tight">
                  Sky Charter India
                </p>
                <p className="text-[#070707]/70 font-ui text-[10px] leading-tight">
                  Typically replies instantly
                </p>
              </div>
            </div>
            <button
              type="button"
              data-ocid="whatsapp.popup_close_button"
              onClick={handleClose}
              className="p-1 rounded-full hover:bg-[#070707]/10 transition-colors"
              aria-label="Close WhatsApp chat"
            >
              <X className="w-4 h-4 text-[#070707]" />
            </button>
          </div>

          {/* Message Body */}
          <div className="px-5 py-4">
            <div
              className="rounded-2xl rounded-tl-sm px-4 py-3 inline-block max-w-[90%]"
              style={{ backgroundColor: "#25D366" }}
            >
              <p className="text-white text-sm font-ui leading-relaxed">
                Need help booking? Chat with us on WhatsApp!
              </p>
              <p className="text-white/70 text-[10px] font-ui mt-1 text-right">
                Now
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="px-5 pb-5">
            <button
              type="button"
              data-ocid="whatsapp.popup_chat_button"
              onClick={handleOpenChat}
              className="w-full py-3 rounded-xl font-ui font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(135deg, #D4AF37, #F5D37A, #D4AF37)",
                color: "#070707",
              }}
            >
              Chat on WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        type="button"
        data-ocid="whatsapp.floating_button"
        onClick={handleToggle}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        style={{
          backgroundColor: "#25D366",
          animation: hasInteracted
            ? undefined
            : "pulse-glow 2s ease-in-out infinite",
        }}
        aria-label="Open WhatsApp chat"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
      </button>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          }
          50% {
            box-shadow: 0 4px 30px rgba(37, 211, 102, 0.7);
          }
        }
      `}</style>
    </div>
  );
}
