import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { href: "#layanan", label: "Layanan" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#harga", label: "Harga" },
  { href: "#testimoni", label: "Testimoni" },
];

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

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden w-9 h-9 text-gray-600 dark:text-zinc-400"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-64" : "max-h-0"
        }`}
      >
        <Separator className="dark:bg-white/6" />
        <div className="bg-white/95 dark:bg-[#0f0f14]/95 backdrop-blur-lg px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
              className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-indigo-500 rounded-md hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
