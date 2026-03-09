import { useEffect, useRef } from "react";
import {
  Globe,
  FileText,
  Code2,
  Database,
  ShoppingCart,
  Wrench,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const services = [
  {
    icon: Globe,
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
    title: "Website Company Profile",
    desc: "Tingkatkan kredibilitas bisnis Anda dengan kehadiran online yang profesional dan responsif.",
    spotlight: "rgba(0, 229, 255, 0.2)",
    delay: 0,
  },
  {
    icon: FileText,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
    title: "Landing Page",
    desc: "Halaman konversi tinggi yang dirancang untuk kampanye marketing dan peluncuran produk.",
    spotlight: "rgba(0, 229, 255, 0.2)",
    delay: 80,
  },
  {
    icon: Code2,
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
    title: "Aplikasi Web Custom",
    desc: "Sistem berbasis web yang dinamis, dibangun dari nol sesuai alur kerja bisnis Anda.",
    spotlight: "rgba(0, 229, 255, 0.2)",
    delay: 160,
  },
  {
    icon: Database,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
    title: "Sistem Informasi / ERP",
    desc: "Digitalisasi dan otomatisasi operasional perusahaan dalam satu platform terpusat.",
    spotlight: "rgba(0, 229, 255, 0.2)",
    delay: 240,
  },
  {
    icon: ShoppingCart,
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
    title: "E-Commerce",
    desc: "Toko online lengkap dengan manajemen produk dan integrasi payment gateway.",
    spotlight: "rgba(0, 229, 255, 0.2)",
    delay: 320,
  },
  {
    icon: Wrench,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
    title: "Maintenance & Support",
    desc: "Pemeliharaan rutin, update keamanan, dan dukungan teknis untuk website Anda.",
    spotlight: "rgba(0, 229, 255, 0.2)",
    delay: 400,
  },
];

export default function Services() {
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
    <section id="layanan" className="py-24 bg-gray-50 dark:bg-[#0a0a10]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          ref={(el) => (refs.current[0] = el)}
          className="text-center max-w-xl mx-auto mb-16 opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-zinc-50 tracking-tight mb-3">
            Apa yang Kami Kerjakan
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-zinc-400">
            Solusi digital end-to-end yang dirancang khusus untuk kebutuhan
            bisnis Anda.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <div
              key={i}
              ref={(el) => (refs.current[i + 1] = el)}
              className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${svc.delay}ms` }}
            >
              <SpotlightCard
                spotlightColor={svc.spotlight}
                className="h-full rounded-xl! p-6! bg-white! dark:bg-zinc-900! border-gray-200! dark:border-zinc-800! group"
              >
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-lg ${svc.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <svc.icon className={`w-5 h-5 ${svc.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100 tracking-tight mb-2">
                  {svc.title}
                </h3>

                {/* Desc */}
                <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
                  {svc.desc}
                </p>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
