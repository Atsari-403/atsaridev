import { useEffect, useRef } from "react";
import {
  MessageCircle,
  CheckCircle2,
  Folder,
  Code2,
  Settings,
} from "lucide-react";
import { Icon } from "@iconify/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import TextType from "./TextType";

const techStack = [
  { icon: "logos:react", bg: "dark:bg-indigo-950/40" },
  { icon: "logos:laravel", bg: "dark:bg-red-950/40" },
  { icon: "logos:tailwindcss-icon", bg:"dark:bg-sky-950/40" },
  { icon: "logos:javascript", bg:"dark:bg-yellow-950/40" },
  { icon: "logos:php", bg:"dark:bg-violet-950/40" },
];

const codeLines = [
  [
    { text: "const", cls: "text-violet-400" },
    { text: " project", cls: "text-indigo-400" },
    { text: " = ", cls: "text-zinc-400" },
    { text: '"atsari.dev"', cls: "text-amber-500" },
  ],
  [
    { text: "function", cls: "text-violet-400" },
    { text: " buildWeb", cls: "text-blue-400" },
    { text: "() {", cls: "text-zinc-400" },
  ],
  [
    { text: "  return", cls: "text-sky-400" },
    { text: ' "solve"', cls: "text-emerald-400" },
  ],
  [{ text: "}", cls: "text-zinc-400" }],
  [{ text: "// deploy → production ✓", cls: "text-zinc-500" }],
];

export default function Hero() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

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
    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, []);

  const smoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-150 h-150 bg-linear-to-bl from-indigo-100/60 to-violet-100/40 rounded-full blur-3xl -z-10 dark:opacity-[0.06]" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-100 h-100 bg-linear-to-tr from-blue-50/60 to-indigo-50/40 rounded-full blur-3xl -z-10 dark:opacity-[0.06]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* ── Left ── */}
        <div
          ref={leftRef}
          className="flex flex-col gap-6 opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <Badge
            variant="outline"
            className="w-fit gap-2 pl-2 pr-3 py-1.5 rounded-full bg-indigo-50 border-indigo-100 text-indigo-600 dark:bg-indigo-950/30 dark:border-indigo-800/40 dark:text-indigo-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
            </span>
            Tersedia untuk proyek baru
          </Badge>

          <h1 className="text-2xl md:text-5xl lg:text-[3.5rem] font-semibold text-gray-900 dark:text-zinc-50 tracking-tight leading-[1.12]">
            <TextType
              text={["Wujudkan Ide Bisnis Digital Anda"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor
              cursorCharacter="|"
              texts={[
                "Wujudkan Ide Bisnis Digital Anda",
                "Bangun Website Impian Anda",
                "Solusi Digital untuk Bisnis Anda",
              ]}
              deletingSpeed={50}
              variableSpeedEnabled={false}
              variableSpeedMin={60}
              variableSpeedMax={120}
              cursorBlinkDuration={0.5}
            />
          </h1>

          <p className="text-base md:text-lg text-gray-500 dark:text-zinc-400 leading-relaxed max-w-lg">
            Kami membangun website, aplikasi web, dan sistem digital yang
            modern, cepat, dan scalable untuk mendorong pertumbuhan bisnis Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg gap-2 px-6 font-medium shadow-sm h-11"
            >
              <a
                href="https://wa.me/6282245155332"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="w-4 h-4" />
                Konsultasi Gratis
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-lg border-gray-300 text-gray-800 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800 h-11 px-6 font-medium"
            >
              <a
                href="#portfolio"
                onClick={(e) => smoothScroll(e, "#portfolio")}
              >
                Lihat Portfolio
              </a>
            </Button>
          </div>
        </div>

        {/* ── Right — Browser Mockup ── */}
        <div
          ref={rightRef}
          className="relative w-full aspect-square md:aspect-4/3 opacity-0 translate-y-6 transition-all duration-700 ease-out"
          style={{ transitionDelay: "160ms" }}
        >
          {/* Browser Window */}
          <div className="absolute inset-0 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700/60 rounded-2xl shadow-lg dark:shadow-white/10 overflow-hidden flex flex-col">
            {/* Browser Bar */}
            <div className="h-10 border-b border-gray-100 dark:border-zinc-700/60 flex items-center px-4 gap-3 bg-white dark:bg-zinc-800/60">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-300" />
              </div>
              <div className="flex-1 h-5 bg-gray-50 dark:bg-zinc-700/60 rounded-md border border-gray-100 dark:border-zinc-600/40 flex items-center px-3">
                <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-mono">
                  atsari.dev/project
                </span>
              </div>
            </div>

            {/* Code Area */}
            <div className="flex-1 bg-gray-50/50 dark:bg-zinc-900/80 flex">
              {/* Sidebar */}
              <div className="w-10 border-r border-gray-100 dark:border-zinc-700/40 flex flex-col items-center pt-4 gap-3">
                {[
                  { icon: Folder, active: true },
                  { icon: Code2, active: false },
                  { icon: Settings, active: false },
                ].map(({ icon: IconComp, active }, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 rounded flex items-center justify-center ${
                      active
                        ? "bg-indigo-100 dark:bg-indigo-950/60 text-indigo-500"
                        : "bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-500"
                    }`}
                  >
                    <IconComp className="w-3 h-3" />
                  </div>
                ))}
              </div>

              {/* Code Lines */}
              <div className="flex-1 p-4 font-mono text-[10px] leading-5 flex flex-col gap-1 overflow-hidden">
                {codeLines.map((line, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 opacity-0"
                    style={{
                      animation: "codeRain 2.4s ease-in-out infinite",
                      animationDelay: `${i * 0.3}s`,
                    }}
                  >
                    {line.map((token, j) => (
                      <span key={j} className={token.cls}>
                        {token.text}
                      </span>
                    ))}
                  </div>
                ))}

                {/* Build Progress */}
                <div className="mt-auto pt-2">
                  <div className="flex justify-between text-[9px] text-gray-400 dark:text-zinc-500 mb-1.5">
                    <span>Build Progress</span>
                    <span>87%</span>
                  </div>
                  <div className="w-full h-1 bg-gray-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-indigo-500 to-violet-500 rounded-full"
                      style={{ width: "87%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating: Performance */}
          <div
            className="absolute -right-4 top-1/4 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700/60 p-3 rounded-xl shadow-lg flex items-center gap-3"
            style={{ animation: "floatCard 3s ease-in-out infinite" }}
          >
            <div className="w-8 h-8 rounded-full bg-green-50 dark:bg-green-950/40 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                Performa 100%
              </span>
              <span className="text-[10px] text-gray-400 dark:text-zinc-500">
                Google PageSpeed
              </span>
            </div>
          </div>

          {/* Floating: Tech Stack — pakai @iconify/react */}
          <div
            className="absolute -left-4 bottom-1/4 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-700/60 p-3 rounded-xl shadow-lg flex items-center gap-2"
            style={{ animation: "floatCard 3.5s ease-in-out infinite 1s" }}
          >
            <div className="flex gap-1">
              {techStack.map((t, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 rounded ${t.bg} flex items-center justify-center`}
                >
                  <Icon icon={t.icon} className="w-3.5 h-3.5" />
                </div>
              ))}
            </div>
            <span className="text-[10px] font-medium text-gray-600 dark:text-zinc-300">
              Tech Stack
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
