import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { gsap } from "gsap";

const navLinks = [
  { href: "#layanan", label: "Layanan" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#harga", label: "Harga" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#kontak", label: "Kontak" },
];

// Lebar panel: tidak full layar, hanya sebagian dari kanan
const PANEL_WIDTH = "min(72vw, 300px)";

// ─── StaggeredMenu Panel ───────────────────────────────────────────────────
function MobileMenuPanel({ open, onClose, navLinks, smoothScroll }) {
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const preLayerElsRef = useRef([]);
  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const busyRef = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      if (!panel) return;

      let preLayers = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll(".sm-prelayer"));
      }
      preLayerElsRef.current = preLayers;
      gsap.set([panel, ...preLayers], { xPercent: 100 });
    });
    return () => ctx.revert();
  }, []);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll(".sm-panel-itemLabel"));
    const layerStates = layers.map((el) => ({
      el,
      start: Number(gsap.getProperty(el, "xPercent")),
    }));
    const panelStart = Number(gsap.getProperty(panel, "xPercent"));

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(
        ls.el,
        { xPercent: ls.start },
        { xPercent: 0, duration: 0.5, ease: "power4.out" },
        i * 0.07,
      );
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: "power4.out" },
      panelInsertTime,
    );

    if (itemEls.length) {
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: "power4.out",
          stagger: { each: 0.1, from: "start" },
        },
        panelInsertTime + panelDuration * 0.15,
      );
    }

    openTlRef.current = tl;
    return tl;
  }, []);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    closeTweenRef.current?.kill();
    closeTweenRef.current = gsap.to([...layers, panel], {
      xPercent: 100,
      duration: 0.32,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        busyRef.current = false;
      },
    });
  }, []);

  useEffect(() => {
    if (open) {
      const tl = buildOpenTimeline();
      if (tl) {
        tl.eventCallback("onComplete", () => {
          busyRef.current = false;
        });
        tl.play(0);
      }
    } else {
      playClose();
    }
  }, [open, buildOpenTimeline, playClose]);

  return (
    <>
      {/* Backdrop gelap — klik untuk tutup, konten di kiri tetap terlihat */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Wrapper panel — muncul dari kanan, tidak full width */}
      <div
        className="fixed top-0 right-0 bottom-0 z-50 pointer-events-none"
        style={{ width: PANEL_WIDTH }}
        aria-hidden={!open}
      >
        {/* Pre-layers animasi stagger */}
        <div
          ref={preLayersRef}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {["#B19EEF", "#5227FF"].map((c, i) => (
            <div
              key={i}
              className="sm-prelayer absolute inset-0"
              style={{ background: c }}
            />
          ))}
        </div>

        {/* Panel utama — ikut dark mode */}
        <aside
          ref={panelRef}
          className="absolute inset-0 bg-white dark:bg-[#0f0f14] flex flex-col overflow-y-auto pointer-events-auto shadow-2xl"
          style={{ zIndex: 10 }}
        >
          {/* Header panel */}
          <div className="flex items-center justify-between px-5 h-16 shrink-0">
            <span className="font-semibold text-base text-indigo-500 tracking-tight">
              atsari.dev
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-100"
              onClick={onClose}
              aria-label="Tutup menu"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <Separator className="dark:bg-white/6" />

          {/* Nav items */}
          <nav className="flex-1 px-5 py-6">
            <ul className="list-none m-0 p-0 flex flex-col">
              {navLinks.map((it) => (
                <li
                  key={it.href}
                  className="sm-panel-itemWrap relative overflow-hidden"
                >
                  <a
                    href={it.href}
                    onClick={(e) => smoothScroll(e, it.href)}
                    className="sm-panel-item relative font-semibold text-[1.35rem] leading-none tracking-tight uppercase inline-block no-underline py-3 text-gray-900 dark:text-zinc-100"
                  >
                    <span className="sm-panel-itemLabel inline-block will-change-transform">
                      {it.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <style>{`
        .sm-panel-item { transition: color 0.15s ease; }
        .sm-panel-item:hover { color: #5227FF !important; }
        .sm-panel-itemLabel { transform-origin: 50% 100%; }
        .dark .sm-panel-item:hover { color: #B19EEF !important; }
      `}</style>
    </>
  );
}

// ─── Navbar utama ──────────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((s) => {
        if (window.pageYOffset >= s.offsetTop - s.clientHeight / 3) {
          current = s.getAttribute("id");
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDark = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    const dark = html.classList.contains("dark");
    setIsDark(dark);
    localStorage.setItem("atsari-theme", dark ? "dark" : "light");
  };

  const smoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-40 backdrop-blur-lg border-b transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-sm border-gray-100 dark:bg-[#0f0f14]/95 dark:border-white/6"
            : "bg-white/80 border-transparent dark:bg-[#0f0f14]/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => smoothScroll(e, "body")}
            className="font-semibold text-lg text-indigo-500 tracking-tight"
          >
            atsari.dev
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => smoothScroll(e, link.href)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDark}
              className="w-9 h-9 text-gray-500 hover:text-indigo-500 dark:text-zinc-400 dark:hover:text-indigo-400"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>

            <Button
              asChild
              size="sm"
              className="hidden md:flex bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 text-sm font-medium shadow-sm"
            >
              <a
                href="https://wa.me/6282245155332"
                target="_blank"
                rel="noreferrer"
              >
                Mulai Proyek
              </a>
            </Button>

            {/* Hamburger — mobile only */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden w-9 h-9 text-gray-600 dark:text-zinc-400"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* StaggeredMenu Panel — mobile only */}
      <MobileMenuPanel
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
        smoothScroll={smoothScroll}
      />
    </>
  );
}
