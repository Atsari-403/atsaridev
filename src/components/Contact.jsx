import { useEffect, useRef } from "react";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const contacts = [
  {
    href: "https://wa.me/6282245155332?text=Halo%20atsari.dev%2C%20saya%20ingin%20konsultasi%20proyek%20web",
    external: true,
    Icon: MessageCircle,
    iconBg: "bg-green-50 dark:bg-green-950/40",
    iconColor: "text-green-500",
    iconBorder: "border-green-100 dark:border-green-800/30",
    hoverBorder: "hover:border-green-300 dark:hover:border-green-700/50",
    hoverShadow: "hover:shadow-[0_8px_30px_rgba(37,211,102,0.08)]",
    title: "WhatsApp",
    detail: "+62 822 4515 5332",
    note: "Respon cepat, siap konsultasi",
    badgeClass:
      "bg-green-50 text-green-600 border-green-100 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800/30",
    badgeLabel: "Chat Sekarang →",
  },
  {
    href: "mailto:afiqatsari@gmail.com",
    external: false,
    Icon: Mail,
    iconBg: "bg-indigo-50 dark:bg-indigo-950/40",
    iconColor: "text-indigo-500",
    iconBorder: "border-indigo-100 dark:border-indigo-800/30",
    hoverBorder: "hover:border-indigo-300 dark:hover:border-indigo-700/50",
    hoverShadow: "hover:shadow-[0_8px_30px_rgba(99,102,241,0.08)]",
    title: "Email",
    detail: "afiqatsari@gmail.com",
    note: "Untuk brief & detail proyek",
    badgeClass:
      "bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-800/30",
    badgeLabel: "Kirim Email →",
  },
  {
    href: null,
    Icon: MapPin,
    iconBg: "bg-violet-50 dark:bg-violet-950/40",
    iconColor: "text-violet-500",
    iconBorder: "border-violet-100 dark:border-violet-800/30",
    hoverBorder: "",
    hoverShadow: "",
    title: "Lokasi",
    detail: "Sidoarjo, Jawa Timur",
    note: "Tersedia secara remote",
    badgeClass:
      "bg-violet-50 text-violet-600 border-violet-100 dark:bg-violet-950/30 dark:text-violet-400 dark:border-violet-800/30",
    badgeLabel: "Remote Friendly ✓",
  },
];

export default function Contact() {
  const refs = useRef([]);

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
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="kontak" className="py-24 bg-gray-50/60 dark:bg-[#0a0a10]">
      <div className="max-w-5xl mx-auto px-6">
        <div
          ref={(el) => (refs.current[0] = el)}
          className="text-center mb-12 opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <h2 className="font-[var(--font-display)] text-2xl md:text-3xl font-semibold text-gray-900 dark:text-zinc-50 tracking-tight mb-3">
            Hubungi Kami
          </h2>
          <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-xl mx-auto">
            Punya pertanyaan atau ingin diskusi proyek? Kami siap membantu
            melalui salah satu saluran berikut.
          </p>
        </div>

        <div
          ref={(el) => (refs.current[1] = el)}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 opacity-0 translate-y-6 transition-all duration-700 ease-out"
          style={{ transitionDelay: "100ms" }}
        >
          {contacts.map((c, i) => {
            const inner = (
              <Card
                className={`h-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl transition-all duration-300 group ${c.hoverBorder} ${c.hoverShadow}`}
              >
                <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-full ${c.iconBg} ${c.iconBorder} border flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <c.Icon className={`w-6 h-6 ${c.iconColor}`} />
                  </div>
                  <div>
                    <h4 className="font-[var(--font-display)] text-base font-semibold text-gray-900 dark:text-zinc-100 mb-1">
                      {c.title}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-zinc-400">
                      {c.detail}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1">
                      {c.note}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-xs font-medium ${c.badgeClass} px-3 py-1 rounded-full`}
                  >
                    {c.badgeLabel}
                  </Badge>
                </CardContent>
              </Card>
            );

            return c.href ? (
              <a
                key={i}
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noreferrer" : undefined}
              >
                {inner}
              </a>
            ) : (
              <div key={i}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
