import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ── Import gambar ────────────────────────────────────────────────────────────
import gambar1 from "@/assets/image/gambar1.png";
import gambar1b from "@/assets/image/gambar1b.png";
import gambar1c from "@/assets/image/gambar1c.png";
import gambar2 from "@/assets/image/gambar2.png";
import gambar2b from "@/assets/image/gambar2b.png";
import gambar2c from "@/assets/image/gambar2c.png";
import gambar3 from "@/assets/image/gambar3.png";
import gambar3b from "@/assets/image/gambar3b.png";
import gambar3c from "@/assets/image/gambar3c.png";
import gambar4 from "@/assets/image/gambar4.png";
import gambar4b from "@/assets/image/gambar4c.png";
import gambar4c from "@/assets/image/gambar4c.png";
import gambar5 from "@/assets/image/gambar5.png";
import gambar5b from "@/assets/image/gambar5b.png";
import gambar5c from "@/assets/image/gambar5c.png";
import gambar6 from "@/assets/image/gambar6.png";
import gambar6b from "@/assets/image/gambar6b.png";
import gambar6c from "@/assets/image/gambar6c.png";

const projects = [
  {
    id: 1,
    title: "Food Order",
    badge: "Web App",
    badgeVariant: "indigo",
    desc: "Aplikasi pemesanan makanan berbasis web dengan UI yang modern.",
    images: [gambar1, gambar1b, gambar1c],
  },
  {
    id: 2,
    title: "Manajemen Stok",
    badge: "Web App",
    badgeVariant: "violet",
    desc: "Sistem pengelolaan inventaris dan stok barang secara real-time dan efisien.",
    images: [gambar2, gambar2b, gambar2c],
  },
  {
    id: 3,
    title: "Company Profile PT Galeh Putri Trans",
    badge: "Landing Page",
    badgeVariant: "teal",
    desc: "Website company profile profesional untuk perusahaan transportasi.",
    images: [gambar3, gambar3b, gambar3c],
  },
  {
    id: 4,
    title: "Website Elektronik Voting",
    badge: "Sistem Informasi",
    badgeVariant: "orange",
    desc: "Platform e-voting aman untuk keperluan pemilihan organisasi.",
    images: [gambar4, gambar4b, gambar4c],
  },
  {
    id: 5,
    title: "Wedding Invitation",
    badge: "Landing Page",
    badgeVariant: "pink",
    desc: "Undangan pernikahan digital yang elegan dan interaktif.",
    images: [gambar5, gambar5b, gambar5c],
  },
  {
    id: 6,
    title: "Web Manajemen Invoice",
    badge: "Sistem Informasi",
    badgeVariant: "gray",
    desc: "Sistem pengelolaan invoice dan tagihan untuk bisnis.",
    images: [gambar6, gambar6b, gambar6c],
  },
];

const badgeStyles = {
  indigo:
    "bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-800/30",
  violet:
    "bg-violet-50 text-violet-600 border-violet-100 dark:bg-violet-950/40 dark:text-violet-400 dark:border-violet-800/30",
  teal: "bg-teal-50 text-teal-600 border-teal-100 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-800/30",
  orange:
    "bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-950/40 dark:text-orange-400 dark:border-orange-800/30",
  pink: "bg-pink-50 text-pink-600 border-pink-100 dark:bg-pink-950/40 dark:text-pink-400 dark:border-pink-800/30",
  gray: "bg-gray-100 text-gray-600 border-gray-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700",
};

const SPRING = { type: "spring", stiffness: 300, damping: 30 };

// ── Slide item — hooks di level komponen (bukan dalam .map) ─────────────────
function Slide({ src, index, containerWidth, x }) {
  const w = containerWidth;
  const rotateY = useTransform(
    x,
    [-(index + 1) * w, -index * w, -(index - 1) * w],
    [90, 0, -90],
    { clamp: false },
  );
  return (
    <motion.div
      className="relative shrink-0 h-full overflow-hidden"
      style={{ width: w, rotateY }}
      transition={SPRING}
    >
      <img
        src={src}
        alt={`slide ${index + 1}`}
        className="w-full h-full object-cover"
        draggable={false}
      />
    </motion.div>
  );
}

// ── Inline carousel — logika identik react-bits Carousel ────────────────────
function InlineCarousel({ images }) {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(0);
  const [isAnimating, setAnimating] = useState(false);
  const [width, setWidth] = useState(300);
  const x = useMotionValue(0);

  const measuredRef = (el) => {
    containerRef.current = el;
    if (el) setWidth(el.offsetWidth);
  };

  if (!images?.length) return null;

  if (images.length === 1) {
    return (
      <div className="w-full aspect-[16/9] overflow-hidden rounded-t-xl bg-gray-100 dark:bg-zinc-800">
        <img
          src={images[0]}
          alt="screenshot"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>
    );
  }

  const handleDragEnd = (_, { offset, velocity }) => {
    const dir =
      offset.x < -10 || velocity.x < -400
        ? 1
        : offset.x > 10 || velocity.x > 400
          ? -1
          : 0;
    if (dir === 0) return;
    setPosition((p) => Math.max(0, Math.min(p + dir, images.length - 1)));
  };

  return (
    <div
      ref={measuredRef}
      className="relative w-full aspect-[16/9] overflow-hidden rounded-t-xl bg-gray-100 dark:bg-zinc-800"
    >
      <motion.div
        className="flex h-full cursor-grab active:cursor-grabbing"
        drag={isAnimating ? false : "x"}
        dragConstraints={{ left: -(width * (images.length - 1)), right: 0 }}
        dragElastic={0.08}
        style={{
          x,
          width: width * images.length,
          perspective: 800,
          perspectiveOrigin: `${position * width + width / 2}px 50%`,
        }}
        onDragEnd={handleDragEnd}
        animate={{ x: -(position * width) }}
        transition={SPRING}
        onAnimationStart={() => setAnimating(true)}
        onAnimationComplete={() => setAnimating(false)}
      >
        {images.map((src, i) => (
          <Slide key={i} src={src} index={i} containerWidth={width} x={x} />
        ))}
      </motion.div>

      {/* Panah kiri */}
      {position > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setPosition((p) => p - 1);
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      )}

      {/* Panah kanan */}
      {position < images.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setPosition((p) => p + 1);
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <motion.button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setPosition(i);
            }}
            className={`rounded-full transition-all duration-200 ${
              position === i ? "bg-white w-4 h-1.5" : "bg-white/50 w-1.5 h-1.5"
            }`}
            animate={{ scale: position === i ? 1.1 : 1 }}
            transition={{ duration: 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ project }) {
  return (
    <div className="flex flex-col bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden hover:border-indigo-300 dark:hover:border-indigo-700/50 hover:shadow-[0_8px_30px_rgb(99,102,241,0.08)] transition-all duration-300">
      <InlineCarousel images={project.images} />
      <div className="p-5 flex flex-col gap-2">
        <Badge
          variant="outline"
          className={`w-fit text-[10px] font-medium uppercase tracking-wider ${badgeStyles[project.badgeVariant]}`}
        >
          {project.badge}
        </Badge>
        <h3 className="font-[var(--font-display)] text-sm font-semibold text-gray-900 dark:text-zinc-100 tracking-tight">
          {project.title}
        </h3>
        <p className="text-xs text-gray-400 dark:text-zinc-500 leading-relaxed">
          {project.desc}
        </p>
      </div>
    </div>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────
export default function Portfolio() {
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
    <section id="portfolio" className="py-24 bg-white dark:bg-[#0f0f14]">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={(el) => (refs.current[0] = el)}
          className="mb-12 opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <h2 className="font-[var(--font-display)] text-2xl md:text-3xl font-semibold text-gray-900 dark:text-zinc-50 tracking-tight mb-3">
            Proyek Terbaru Kami
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-zinc-400">
            Beberapa Proyek terbaik yang telah kami selesaikan untuk klien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <div
              key={proj.id}
              ref={(el) => (refs.current[i + 1] = el)}
              className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <ProjectCard project={proj} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
