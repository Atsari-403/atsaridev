import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-6");
            entry.target.classList.add("opacity-100", "translate-y-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 -z-10" />
      {/* subtle grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] -z-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      <div
        ref={ref}
        className="max-w-3xl mx-auto px-6 text-center opacity-0 translate-y-6 transition-all duration-700 ease-out"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-zinc-50 tracking-tight mb-4">
          Siap Memulai Proyek Anda?
        </h2>
        <p className="text-gray-500 dark:text-zinc-400 text-sm md:text-base mb-8 max-w-xl mx-auto">
          Konsultasikan kebutuhan digital Anda sekarang — gratis, tanpa
          komitmen.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-lg gap-2 px-7 h-11"
        >
          <a
            href="https://wa.me/6282245155332?text=Halo%20atsari.dev%2C%20saya%20ingin%20konsultasi%20proyek%20web"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle className="w-4 h-4 text-green-500" />
            Chat WhatsApp Sekarang
          </a>
        </Button>
      </div>
    </section>
  );
}
