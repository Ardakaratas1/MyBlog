import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      // Scroll state
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section calculation
      const sections = ["hero", "work", "education", "skills", "courses", "contact"];
      let current = "hero";

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = sectionId;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const offset = 80; // height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { label: "Ana Sayfa", id: "hero" },
    { label: "Projeler", id: "work" },
    { label: "Eğitim", id: "education" },
    { label: "Yetenekler", id: "skills" },
    { label: "Dersler", id: "courses" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div 
        className={`inline-flex items-center rounded-full border border-white/[0.08] bg-surface/85 backdrop-blur-md px-3 py-2 transition-all duration-300 ${
          isScrolled ? "shadow-lg shadow-black/30 border-white/[0.12]" : ""
        }`}
      >
        {/* Logo */}
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, "hero")}
          className="group relative flex items-center justify-center w-8 h-8 rounded-full bg-bg overflow-hidden cursor-pointer"
        >
          {/* Logo accent ring */}
          <div className="absolute inset-0 rounded-full p-[1.5px] accent-gradient group-hover:rotate-180 transition-transform duration-700" />
          <div className="absolute inset-[1.5px] rounded-full bg-bg flex items-center justify-center">
            <span className="font-display font-bold italic text-xs tracking-tighter text-white">AK</span>
          </div>
        </a>

        {/* Divider */}
        <div className="w-px h-4 bg-white/10 mx-2 md:mx-3" />

        {/* Links */}
        <div className="flex items-center gap-1 md:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-[11px] md:text-xs rounded-full px-3 py-1.5 transition-all duration-300 font-medium ${
                  isActive 
                    ? "text-accent bg-white/[0.05]" 
                    : "text-muted hover:text-text-primary hover:bg-white/[0.03]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-white/10 mx-2 md:mx-3" />

        {/* Say Hi Button */}
        <a 
          href="#contact"
          onClick={(e) => handleNavClick(e, "contact")}
          className="relative group inline-flex items-center justify-center rounded-full text-[11px] md:text-xs font-semibold px-4 py-1.5 overflow-hidden transition-all duration-300 bg-accent text-bg hover:opacity-90"
        >
          <span>İletişim</span>
          <span className="ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </a>
      </div>
    </nav>
  );
}
