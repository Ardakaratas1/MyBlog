import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#hero", label: "Ana Sayfa" },
    { href: "#work", label: "Projeler" },
    { href: "#education", label: "Eğitim" },
    { href: "#skills", label: "Yetenekler" },
    { href: "#courses", label: "Dersler" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/70 backdrop-blur-md border-b border-white/[0.04] px-6 py-4">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        {/* Sol taraftaki Logo / İsim */}
        <a href="#hero" className="font-display font-bold text-white tracking-wider hover:text-accent transition duration-300">
          AK<span className="text-accent">.</span>
        </a>

        {/* Masaüstü Menüsü: Mobilde tamamen gizli (`hidden`), md ekrandan itibaren esnek */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase font-semibold tracking-widest text-muted hover:text-white transition duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded-full bg-accent text-bg hover:opacity-90 transition duration-300"
          >
            İletişim
          </a>
        </div>

        {/* Mobil Hamburger Butonu: Sadece küçük ekranlarda görünür (`md:hidden`) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block md:hidden text-white focus:outline-none z-50 p-1 cursor-pointer"
        >
          {isOpen ? <X className="w-6 h-6 text-accent" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobil Açılır Menü Paneli */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-b border-white/[0.06] flex flex-col items-center p-8 gap-6 animate-fade-in md:hidden shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm uppercase font-semibold tracking-widest text-white/90 hover:text-accent transition duration-300 w-full text-center py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="text-sm uppercase font-bold tracking-widest px-8 py-3 rounded-full bg-accent text-bg w-full text-center hover:opacity-90 transition duration-300 mt-2"
          >
            İletişim
          </a>
        </div>
      )}
    </nav>
  );
}