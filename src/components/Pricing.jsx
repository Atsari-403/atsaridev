import { useEffect, useRef } from "react";
import { Check, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const plans = [
  {
    name: "Starter",
    sub: "Untuk UMKM & personal brand",
    price: "Rp 750.000",
    note: "Mulai dari harga tersebut",
    cta: "Pilih Starter",
    popular: false,
    features: [
      "Company Profile (max 5 hal.)",
      "Desain responsif mobile & desktop",
      "1× Revisi desain",
      "Form kontak & WhatsApp link",
      "Estimasi 5–7 hari kerja",
    ],
    delay: 0,
  },
  {
    name: "Professional",
    sub: "Untuk bisnis berkembang",
    price: "Rp 2.500.000",
    note: "Mulai dari harga tersebut",
    cta: "Pilih Professional",
    popular: true,
    features: [
      "Web App / Sistem custom",
      "Dashboard admin panel",
      "Database & manajemen data",
      "3× Revisi desain",
      "Maintenance 1 bulan gratis",
    ],
    delay: 100,
  },
  {
    name: "Enterprise",
    sub: "Untuk perusahaan & skala besar",
    price: "Mulai Rp 5.000.000",
    note: "Harga menyesuaikan kebutuhan",
    cta: "Konsultasi Dulu",
    popular: false,
    features: [
      "Sistem ERP / E-Commerce lengkap",
      "Integrasi API pihak ketiga",
      "Multi-user & role management",
      "Revisi unlimited (fase dev)",
      "Priority support 3 bulan",
    ],
    delay: 200,
  },
];

export default function Pricing() {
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
      { threshold: 0.1 },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="harga"
      className="py-24 bg-gray-50 dark:bg-[#0a0a10] relative overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-gray-200 dark:via-zinc-700/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={(el) => (refs.current[0] = el)}
          className="text-center max-w-xl mx-auto mb-16 opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-zinc-50 tracking-tight mb-3">
            Pilih Paket yang Sesuai
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-zinc-400">
            Harga transparan dan terjangkau untuk semua skala bisnis. Tidak ada
            biaya tersembunyi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              ref={(el) => (refs.current[i + 1] = el)}
              className={`opacity-0 translate-y-6 transition-all duration-700 ease-out ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
              style={{ transitionDelay: `${plan.delay}ms` }}
            >
              {plan.popular ? (
                <div className="relative bg-indigo-600 rounded-xl p-8">
                  <Badge className="absolute -top-3 right-6 bg-violet-500 hover:bg-violet-500 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                    Paling Populer
                  </Badge>
                  <h3 className="text-lg font-semibold text-white tracking-tight mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-indigo-200 mb-5">{plan.sub}</p>
                  <p className="font-semibold text-white mb-1">
                    {plan.price}
                  </p>
                  <p className="text-[11px] text-indigo-300 mb-6">
                    {plan.note}
                  </p>
                  <Button
                    asChild
                    className="w-full bg-white hover:bg-gray-50 text-indigo-600 font-medium rounded-lg mb-7 gap-2 shadow-sm"
                  >
                    <a
                      href="https://wa.me/6282245155332"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="w-4 h-4 text-green-500" />
                      {plan.cta}
                    </a>
                  </Button>
                  <Separator className="bg-indigo-500/40 mb-6" />
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((f, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2.5 text-sm text-indigo-100"
                      >
                        <Check className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Card className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm">
                  <CardContent className="p-8">
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-gray-900 dark:text-zinc-100 tracking-tight mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-5">{plan.sub}</p>
                    <p className="text-2xl font-[var(--font-display)] font-semibold text-gray-900 dark:text-zinc-100 mb-1">
                      {plan.price}
                    </p>
                    <p className="text-[11px] text-gray-400 mb-6">
                      {plan.note}
                    </p>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-gray-200 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800 rounded-lg mb-7 gap-2 font-medium"
                    >
                      <a
                        href="https://wa.me/6282245155332"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle className="w-4 h-4 text-green-500" />
                        {plan.cta}
                      </a>
                    </Button>
                    <Separator className="mb-6 dark:bg-zinc-800" />
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((f, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2.5 text-sm text-gray-500 dark:text-zinc-400"
                        >
                          <Check className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 dark:text-zinc-600 mt-10">
          * Harga dapat berubah tergantung kompleksitas proyek. Konsultasi
          gratis sebelum deal.
        </p>
      </div>
    </section>
  );
}
