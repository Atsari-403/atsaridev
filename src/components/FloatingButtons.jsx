import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

export default function FloatingButtons() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* WhatsApp Float */}
      <a
        href="https://wa.me/6282245155332"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[#25d366] flex items-center justify-center transition-transform duration-300 hover:scale-110"
      >
        <Icon icon="mdi:whatsapp" className="text-white text-3xl" />
      </a>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg transition-all duration-300 ${
          showBackTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <Icon icon="solar:arrow-up-linear" className="text-xl" />
      </button>
    </>
  );
}
