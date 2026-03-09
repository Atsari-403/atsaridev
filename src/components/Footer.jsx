import { Github, Instagram, Music2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { label: "Layanan", href: "#layanan" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Harga", href: "#harga" },
  { label: "Testimoni", href: "#testimoni" },
];

const serviceLinks = [
  "Company Profile",
  "Landing Page",
  "Sistem Informasi",
  "Maintenance",
];

const socials = [
  { href: "https://github.com/Atsari-403", Icon: Github },
  { href: "https://www.instagram.com/atsari._/", Icon: Instagram },
  { href: "https://www.tiktok.com/@atsari21", Icon: Music2 },
];

export default function Footer() {
  const smoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-white dark:bg-[#0f0f14] border-t border-gray-100 dark:border-zinc-800/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <a
              href="#"
              className="font-[var(--font-display)] font-semibold text-xl text-gray-900 dark:text-zinc-50 tracking-tight mb-4 block"
            >
              atsari.dev
            </a>
            <p className="text-sm text-gray-500 dark:text-zinc-500 max-w-sm mb-6 leading-relaxed">
              Mitra teknologi tepercaya untuk membangun solusi digital yang
              modern, cepat, dan scalable.
            </p>
            <div className="flex gap-3">
              {socials.map(({ href, Icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg border border-gray-200 dark:border-zinc-800 flex items-center justify-center text-gray-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700/60 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold text-gray-900 dark:text-zinc-100 uppercase tracking-wider mb-4">
              Navigasi
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => smoothScroll(e, link.href)}
                    className="text-sm text-gray-500 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold text-gray-900 dark:text-zinc-100 uppercase tracking-wider mb-4">
              Layanan
            </p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="dark:bg-zinc-800/60 mb-8" />

        <p className="text-xs text-gray-400 dark:text-zinc-600 text-center">
          atsari.dev — Build with Thinkpad X220.
        </p>
      </div>
    </footer>
  );
}
