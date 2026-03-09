import { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const testimonials = [
  {
    quote:
      "Website perusahaan kami jadi jauh lebih profesional. Tim atsari.dev sangat komunikatif dan mengerti kebutuhan brand kami dari awal.",
    name: "Andi Pratama",
    initials: "AP",
    avatarBg: "bg-indigo-50 dark:bg-indigo-950/40",
    avatarText: "text-indigo-600 dark:text-indigo-400",
    avatarBorder: "border-indigo-100 dark:border-indigo-800/30",
    delay: 0,
  },
  {
    quote:
      "Sistem informasi online-nya berjalan sangat mulus. Karyawan mudah menggunakannya dan layanan after-sales sangat responsif.",
    name: "Siti Rahma",
    initials: "SR",
    avatarBg: "bg-violet-50 dark:bg-violet-950/40",
    avatarText: "text-violet-600 dark:text-violet-400",
    avatarBorder: "border-violet-100 dark:border-violet-800/30",
    delay: 100,
  },
  {
    quote:
      "Memudahkan untuk membuat undangan digital. Sangat merekomendasikan atsari.dev untuk solusi web profesional.",
    name: "Dimas Kusuma",
    initials: "DK",
    avatarBg: "bg-blue-50 dark:bg-blue-950/40",
    avatarText: "text-blue-600 dark:text-blue-400",
    avatarBorder: "border-blue-100 dark:border-blue-800/30",
    delay: 200,
  },
];

export default function Testimonials() {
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
    <section id="testimoni" className="py-24 bg-white dark:bg-[#0f0f14]">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={(el) => (refs.current[0] = el)}
          className="text-center max-w-xl mx-auto mb-16 opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <h2 className="font-[var(--font-display)] text-2xl md:text-3xl font-semibold text-gray-900 dark:text-zinc-50 tracking-tight mb-3">
            Kata Klien Kami
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-zinc-400">
            Kepercayaan klien adalah prioritas kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => (refs.current[i + 1] = el)}
              className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${t.delay}ms` }}
            >
              <Card className="h-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm">
                <CardContent className="p-6 flex flex-col h-full">
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array(5)
                      .fill(0)
                      .map((_, j) => (
                        <Star
                          key={j}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm text-gray-600 dark:text-zinc-400 italic leading-relaxed flex-1 mb-6">
                    "{t.quote}"
                  </p>

                  <Separator className="mb-5 dark:bg-zinc-800" />

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full ${t.avatarBg} ${t.avatarBorder} border flex items-center justify-center font-semibold text-xs ${t.avatarText}`}
                    >
                      {t.initials}
                    </div>
                    <span className="font-[var(--font-display)] text-sm font-semibold text-gray-900 dark:text-zinc-100 tracking-tight">
                      {t.name}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
