import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Mail, 
  ChevronDown,
  Send,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Scene3D from "./components/Scene3D";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Explicit TypeScript interfaces for Course groups
interface Course {
  code: string;
  name: string;
  grade: string;
  highlight?: boolean;
}

interface CourseGroup {
  title: string;
  isOngoing?: boolean;
  courses: Course[];
}

// Custom Roles for typewriter
const ROLES = ["Yazılım Geliştirici", "Bilgisayar Mühendisi Adayı", "Problem Çözücü", "Sistem Tasarımcısı"];

// FEATURE 6: Floating Code Snippets data
const CODE_SNIPPETS = [
  'System.out.println("Hello World");',
  'SELECT * FROM students WHERE gpa > 3.0;',
  'function deploy() { return success; }',
  'git commit -m "feat: new feature"',
  'const future = await build(dreams);',
  'public class Main { }',
  'npm run build && npm start',
  'for (int i = 0; i < n; i++) { }',
  'import React from "react";',
  'CREATE TABLE projects (...);',
  'while (learning) { grow(); }',
  '// TODO: change the world',
  'docker-compose up -d',
  'interface Developer { code(): void }',
  'catch (Exception e) { retry(); }',
];

// Project Data Adapted to Arda's Tech Stack
const PROJECTS = [
  {
    id: 1,
    title: "SwingDBMS",
    category: "no-ai",
    desc: "Kendi veritabanı yönetim aracımı kendim yazdım! Java Swing ve MySQL ile tasarladığım, SQL sorgularını pencereli arayüzde çalıştıran hafif masaüstü yazılımım.",
    tags: ["Java", "Java Swing", "MySQL"],
    ai: false,
    badge: "Masaüstü Uygulaması"
  },
  {
    id: 2,
    title: "LiteSQL-Parser",
    category: "no-ai",
    desc: "SQL sorgularının arkasındaki sihri çözmek için C dilinde yazdığım parser. SELECT ve INSERT komutlarını ayrıştırıp, RAM üzerinde sanal tablolar oluşturuyor.",
    tags: ["C", "Makefile", "Algorithms"],
    ai: false,
    badge: "Sistem"
  },
  {
    id: 3,
    title: "AydınCoursePlanner",
    category: "ai",
    desc: "Dönem başında ders seçim stresine son! Öğrencilerin not hedeflerini analiz edip yapay zeka desteğiyle en uygun haftalık ders planını öneren web portalı.",
    tags: ["HTML5", "CSS3", "JavaScript", "Java"],
    ai: true,
    badge: "✦ AI Powered"
  },
  {
    id: 4,
    title: "WebPaint-Pro",
    category: "no-ai",
    desc: "Tarayıcıyı dijital tuvale çevirdim! HTML5 Canvas ve saf JavaScript ile geliştirdiğim, katman desteği ve özel fırçalar barındıran çizim uygulaması.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    ai: false,
    badge: "Web"
  },
  {
    id: 5,
    title: "AydınChat",
    category: "no-ai",
    desc: "Yerel ağda hızlıca mesajlaşmak için tasarladığım TCP/IP sohbet yazılımı. Çoklu istemci desteğiyle Java soket programlamanın temellerini barındırıyor.",
    tags: ["Java", "Java Swing", "Sockets"],
    ai: false,
    badge: "Ağ / Soket"
  },
  {
    id: 6,
    title: "TextPredictor",
    category: "ai",
    desc: "Markov Zinciri algoritması kullanarak yazdığım metin tahminleyicisi. Java ile kelime sıklıklarını analiz ederek bir sonraki olası kelimeleri öneriyor.",
    tags: ["Java", "Algorithms", "NLP"],
    ai: true,
    badge: "✦ AI Powered"
  }
];

// Skills Data
const SKILL_CATEGORIES = [
  {
    title: "Programlama Dilleri & Teknolojiler (Orta Seviye)",
    skills: [
      { name: "Java", note: "Nesne Yönelimli Programlama ve veri yapılarında ana dilim." },
      { name: "Java Swing", note: "Masaüstü kullanıcı arayüzü (GUI) ve pencereli uygulamalar." },
      { name: "MySQL", note: "İlişkisel veritabanı tasarımı, tablolar arası ilişkiler og SQL sorguları." },
      { name: "HTML & CSS", note: "Modern responsive arayüz tasarımları ve flex/grid yerleşimleri." },
      { name: "JavaScript", note: "Esnek DOM manipülasyonları, eşzamanlı işlemler ve modern web mantığı." },
      { name: "C", note: "Sistem programlama, bellek yönetimi ve düşük seviyeli kod temellerim." }
    ]
  }
];

const COURSE_GROUPS: CourseGroup[] = [
  {
    title: "1. Sınıf 1. Dönem",
    courses: [
      { code: "TLL 101", name: "Turkish Language I", grade: "CB" },
      { code: "SEN 123", name: "Computer Programming I", grade: "DD" },
      { code: "ENG 119", name: "Professional English I", grade: "AA", highlight: true },
      { code: "COM 165", name: "Introduction to Computer Engineering", grade: "AA", highlight: true },
      { code: "CHE 107", name: "General Chemistry", grade: "DC" },
      { code: "PHY 103", name: "Physics I", grade: "AA", highlight: true },
      { code: "MAT 145", name: "Calculus I", grade: "CB" }
    ]
  },
  {
    title: "1. Sınıf 2. Dönem",
    courses: [
      { code: "PHY 104", name: "Physics II", grade: "AA", highlight: true },
      { code: "ENG 118", name: "Professional English II", grade: "CB" },
      { code: "BLE 101", name: "Business Law and Professional Ethics", grade: "CB" },
      { code: "SEN 122", name: "Computer Programming II", grade: "CC" },
      { code: "TLL 102", name: "Turkish Language II", grade: "BB" },
      { code: "MAT 146", name: "Calculus II", grade: "BB" },
      { code: "MAT 209", name: "Linear Algebra", grade: "BB" }
    ]
  },
  {
    title: "2. Sınıf 1. Dönem",
    courses: [
      { code: "MAT 251", name: "Numerical Methods", grade: "CB" },
      { code: "MAT 249", name: "Differential Equations", grade: "AA", highlight: true },
      { code: "SEN 253", name: "Object Oriented Programming", grade: "BB" },
      { code: "SEN 251", name: "Data Structures", grade: "BA", highlight: true },
      { code: "COM 275", name: "Discrete Mathematics", grade: "BB" },
      { code: "COM 273", name: "Digital System Design", grade: "BB" },
      { code: "ATA 103", name: "Principles of Ataturk and the History of Revolutions I", grade: "BB" }
    ]
  },
  {
    title: "2. Sınıf 2. Dönem",
    courses: [
      { code: "MAT 253", name: "Probability and Statistics", grade: "BA", highlight: true },
      { code: "ATA 104", name: "Principles of Ataturk and the History of Revolutions II", grade: "BA", highlight: true },
      { code: "COM 232", name: "Visual Programming for Software Design", grade: "BA", highlight: true },
      { code: "SEN 244", name: "Database Systems", grade: "AA", highlight: true },
      { code: "COM 214", name: "Introduction to Web Technologies", grade: "CB" },
      { code: "COM 284", name: "Computer Organization", grade: "AA", highlight: true },
      { code: "TRE 301", name: "Translation Oriented Media Studies", grade: "AA", highlight: true }
    ]
  },
  {
    title: "3. Sınıf 1. Dönem (Devam Eden)",
    isOngoing: true,
    courses: [
      { code: "COM 337", name: "Advanced Programming", grade: "Devam Ediyor" },
      { code: "SEN 362", name: "Operating Systems", grade: "Devam Ediyor" },
      { code: "COM 373", name: "Algorithmic Mathematics", grade: "Devam Ediyor" },
      { code: "YUM 303", name: "Work Placement I (Staj)", grade: "Devam Ediyor" },
      { code: "COM 329", name: "Web Programming", grade: "Devam Ediyor" },
      { code: "COM 357", name: "Theory of Computation", grade: "Devam Ediyor" }
    ]
  },
  {
    title: "Gelecek Dönemler (Planlanan)",
    courses: [
      { code: "COM 326", name: "Software Design Applications", grade: "Planlandı" },
      { code: "SEN 322", name: "Software Engineering", grade: "Planlandı" },
      { code: "COM 328", name: "Computer Networks", grade: "Planlandı" },
      { code: "SEN 386", name: "Analysis and Design of Algorithms", grade: "Planlandı" },
      { code: "YUM 306", name: "Work Placement II (Staj)", grade: "Planlandı" },
      { code: "COM 382", name: "Microprocessors", grade: "Planlandı" },
      { code: "IGS 304", name: "Occupational Health and Safety", grade: "Planlandı" },
      { code: "YUM 403", name: "Work Placement III", grade: "Planlandı" },
      { code: "COM 435", name: "Graduation Project I", grade: "Planlandı" },
      { code: "COM 481", name: "Human Computer Interaction", grade: "Planlandı" },
      { code: "COM 474", name: "Graduation Project II", grade: "Planlandı" },
      { code: "GRI 403", name: "Entrepreneurship", grade: "Planlandı" },
      { code: "COM 476", name: "Special Topics in Computer Engineering", grade: "Planlandı" }
    ]
  }
];

const STATS = [
  { value: 2, suffix: "+ Yıl", label: "Kodlama Deneyimi", color: "text-accent" },
  { value: 20, suffix: "+ Ders", label: "Tamamlanan Ders", color: "text-[#6C63FF]" },
  { value: 3.08, suffix: " GPA", label: "Not Ortalaması", color: "text-accent", isDecimal: true },
];

function useCountUp(target: number, isVisible: boolean, duration = 2000, isDecimal = false) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = eased * target;
      setCount(isDecimal ? parseFloat(current.toFixed(2)) : Math.floor(current));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isVisible, target, duration, isDecimal]);

  return count;
}

function AnimatedStat({ value, suffix, label, color, isDecimal = false }: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  isDecimal?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const count = useCountUp(value, isVisible, 2000, isDecimal);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="scroll-reveal">
      <h3 className={`text-4xl md:text-5xl lg:text-6xl font-display font-bold ${color} mb-2 stat-counter`}>
        {isDecimal ? count.toFixed(2) : count}{suffix}
      </h3>
      <p className="text-[10px] md:text-xs uppercase tracking-widest text-muted">{label}</p>
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState("all");
  const [openAccordions, setOpenAccordions] = useState<number[]>([]);

  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const heroContainerRef = useRef<HTMLDivElement>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      setFormStatus("error");
      return;
    }
    setFormStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "519abebf-409b-4dc9-af60-ff5cc13e995e",
          name: formName,
          email: formEmail,
          message: formMessage,
          subject: "Portfolyo Sitesinden Yeni Mesaj - " + formName
        })
      });
      const result = await response.json();
      if (result.success) {
        setFormStatus("success");
        setFormName("");
        setFormEmail("");
        setFormMessage("");
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".blur-in", 
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.15, delay: 0.2 }
      );
      tl.fromTo(".name-reveal",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2 },
        "-=0.7"
      );
    }, heroContainerRef);

    return () => ctx.revert();
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll(".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale").forEach((el) => {
        observer.observe(el);
      });
    }, 100);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [isLoading]);

  useEffect(() => {
    const dot = document.getElementById("cursor-dot");
    const circle = document.getElementById("cursor-circle");
    if (!dot || !circle) return;

    let mouseX = 0, mouseY = 0;
    let circleX = 0, circleY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const animateCircle = () => {
      circleX += (mouseX - circleX) * 0.15;
      circleY += (mouseY - circleY) * 0.15;
      circle.style.left = `${circleX}px`;
      circle.style.top = `${circleY}px`;
      requestAnimationFrame(animateCircle);
    };

    window.addEventListener("mousemove", handleMouseMove);
    const animationFrame = requestAnimationFrame(animateCircle);

    const hoverables = document.querySelectorAll("a, button, [role='button'], .accordion-header, .project-card, .skill-pill");
    const onEnter = () => document.body.classList.add("hovering-interactive");
    const onLeave = () => document.body.classList.remove("hovering-interactive");

    hoverables.forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
      hoverables.forEach(el => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [isLoading]);

  const handleCardTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    
    const inner = card.querySelector(".project-card-inner") as HTMLElement;
    if (inner) {
      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }
  }, []);

  const handleCardReset = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const inner = card.querySelector(".project-card-inner") as HTMLElement;
    if (inner) {
      inner.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }
  }, []);

  const toggleAccordion = (index: number) => {
    if (openAccordions.includes(index)) {
      setOpenAccordions(openAccordions.filter(i => i !== index));
    } else {
      setOpenAccordions([...openAccordions, index]);
    }
  };

  const filteredProjects = PROJECTS.filter(
    (p) => projectFilter === "all" || p.category === projectFilter
  );

  return (
    <div ref={heroContainerRef} className="relative min-h-screen bg-bg selection:bg-accent/30 selection:text-white overflow-hidden text-text-primary font-body animate-fade-in">
      
      {/* Custom Cursor elements (Hidden on mobile for better touch experience) */}
      <div className="custom-cursor-dot hidden md:block" id="cursor-dot"></div>
      <div className="custom-cursor-circle hidden md:block" id="cursor-circle"></div>

      {/* FEATURE 4: Film Grain Overlay */}
      <div className="film-grain" />

      <AnimatePresence>
        {isLoading ? (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        ) : (
          <div className="w-full">
            {/* 3D Background Scene */}
            <Scene3D />

            {/* FEATURE 6: Floating Code Snippets (Hidden or minimized on mobile for readability) */}
            <div className="floating-code-container hidden sm:block">
              {CODE_SNIPPETS.map((snippet, i) => (
                <div
                  key={i}
                  className="floating-code-snippet"
                  style={{
                    left: `${5 + (i * 6.5) % 90}%`,
                    animationDuration: `${25 + (i * 7) % 20}s`,
                    animationDelay: `${(i * 3.7) % 15}s`,
                    fontSize: `${9 + (i % 4)}px`,
                  }}
                >
                  {snippet}
                </div>
              ))}
            </div>

            <Navbar />

            {/* Hero Section */}
            <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 md:py-0">
              {/* FEATURE 5: Aurora gradient mesh */}
              <div className="aurora-mesh z-[5]" />
              
              {/* Dark Overlays */}
              <div className="absolute inset-0 bg-bg/40 z-10" />
              <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-10" />

              {/* Hero Contents */}
              <div className="container mx-auto px-6 relative z-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12 mt-12 md:mt-16">
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="blur-in inline-block rounded-full bg-stroke px-4 py-1.5 text-xs font-semibold text-accent border border-accent/20 mb-6 tracking-wide">
                    Bilgisayar Mühendisliği Öğrencisi
                  </div>
                  <h1 className="name-reveal text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-none tracking-tight text-white mb-6">
                    Arda <br className="hidden md:inline" />
                    <span className="text-accent-gradient">Karataş</span>
                  </h1>
                  <div className="blur-in text-xl sm:text-2xl md:text-3xl font-display font-medium text-text-primary/95 mb-4 flex flex-wrap justify-center md:justify-start items-center gap-2">
                    <span className="text-muted">Ben bir</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={roleIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="text-accent italic font-semibold"
                      >
                        {ROLES[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="blur-in text-xs sm:text-sm md:text-base text-muted max-w-lg mb-8 leading-relaxed">
                    İstanbul Aydın Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Java, C ve modern web teknolojileri üzerine çalışıyor; veritabanı yönetim sistemlerinden sözdizim çözümleyicilere kadar farklı alanlarda projeler geliştiriyorum. Yazılımı sadece kod yazmak olarak değil, karmaşık problemlere zarif çözümler üretmek olarak görüyorum.
                  </p>
                  <div className="blur-in flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <a href="#work" className="btn btn-primary text-center rounded-full px-8 py-3.5 bg-accent text-bg font-semibold hover:opacity-90 transition duration-300">
                      Projelerimi Gör
                    </a>
                    <a href="#contact" className="btn text-center border border-white/10 hover:border-accent hover:text-accent rounded-full px-8 py-3.5 font-semibold bg-white/5 transition duration-300">
                      İletişime Geç ↗
                    </a>
                  </div>
                </div>

                {/* Profile Avatar */}
                <div className="blur-in flex-shrink-0 flex items-center justify-center z-10 w-full md:w-auto">
                  <div className="relative w-48 h-56 sm:w-64 sm:h-72 md:w-80 md:h-96 flex items-center justify-center animate-pulse-glow">
                    <div className="w-[92%] h-[92%] bg-gradient-to-tr from-[#6C63FF] to-accent p-[2px]" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
                      <img 
                        src="/assets/profile.png?v=8" 
                        alt="Arda Karataş" 
                        className="w-full h-full object-cover bg-surface"
                        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Scroll Chevron */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 select-none pointer-events-none">
                <span className="text-[10px] text-gray-500 tracking-[0.2em] font-semibold uppercase">SCROLL</span>
                <div className="w-[1px] h-10 bg-white/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-scroll-down" />
                </div>
              </div>
            </section>

            {/* Selected Works Bento Grid */}
            <section id="work" className="py-20 md:py-24 bg-bg/90 backdrop-blur-sm relative z-20">
              <div className="container max-w-[1200px] mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
                  <div className="scroll-reveal">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-[1px] bg-accent" />
                      <span className="text-xs text-accent uppercase tracking-[0.3em] font-bold">PORTFOLYO</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                      Seçilmiş <span className="italic font-normal">Projeler</span>
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2 scroll-reveal stagger-2">
                    {["all", "ai", "no-ai"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setProjectFilter(cat)}
                        className={`text-[10px] sm:text-xs uppercase font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border transition duration-300 ${
                          projectFilter === cat 
                            ? "bg-accent text-bg border-accent shadow-md shadow-accent/10"
                            : "bg-surface border-white/[0.05] text-muted hover:border-white/10 hover:text-white"
                        }`}
                      >
                        {cat === "all" ? "Tümü" : cat === "ai" ? "Yapay Zeka ✦" : "Klasik / Sistem"}
                      </button>
                    ))}
                  </div>
                </div>

                <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, idx) => {
                      // Custom Bento spanning layout remains on desktop, snaps to full width on mobile
                      const colSpan = idx % 4 === 0 || idx % 4 === 3 ? "md:col-span-7" : "md:col-span-5";
                      return (
                        <motion.div
                          layout
                          key={project.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.4 }}
                          className={`col-span-1 ${colSpan} group relative`}
                          onMouseMove={handleCardTilt}
                          onMouseLeave={handleCardReset}
                          style={{ perspective: 1000 }}
                        >
                          <div className="project-card project-card-inner card-spotlight relative bg-surface/80 backdrop-blur-md border border-white/[0.06] rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between transition-[border-color,box-shadow,background-color] duration-300 hover:border-accent/40 hover:shadow-2xl hover:shadow-black/50 overflow-hidden">
                            <div className="absolute inset-0 halftone-overlay opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 pointer-events-none" />

                            <div className="relative z-[2]">
                              <div className="flex justify-between items-start mb-6">
                                <span className={`text-[9px] sm:text-[10px] font-bold tracking-widest px-2.5 py-1 rounded border uppercase ${
                                  project.ai 
                                    ? "text-accent border-accent/25 bg-accent/5 animate-pulse-glow" 
                                    : "text-muted border-white/10 bg-white/5"
                                }`}>
                                  {project.badge}
                                </span>
                              </div>
                              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-3 tracking-tight group-hover:text-accent transition duration-300">
                                {project.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-muted mb-8 leading-relaxed">
                                {project.desc}
                              </p>
                            </div>

                            <div className="relative z-[2]">
                              <div className="flex flex-wrap gap-1.5 mb-6">
                                {project.tags.map(tag => (
                                  <span key={tag} className="font-code text-[9px] sm:text-[10px] text-white/70 bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 rounded">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              <a href="https://github.com/Ardakaratas1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-accent group/btn">
                                <span>Projeyi Göster</span>
                                <span className="transition-transform group-hover/btn:translate-x-0.5">→</span>
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </div>
            </section>

            {/* Education & Skills Section */}
            <section id="education" className="py-20 md:py-24 bg-surface/50 backdrop-blur-sm border-y border-white/[0.04] relative z-20 overflow-hidden">
              <div className="aurora-mesh" style={{ opacity: 0.08 }} />
              
              <div className="container max-w-[1200px] mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                  
                  {/* Left Column: Education */}
                  <div className="lg:col-span-7 w-full">
                    <div className="scroll-reveal">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-[1px] bg-accent" />
                        <span className="text-xs text-accent uppercase tracking-[0.3em] font-bold">AKADEMİK</span>
                      </div>
                      <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-10 md:mb-16">
                        Eğitim <span className="italic font-normal">Geçmişi</span>
                      </h2>
                    </div>

                    <div className="flex flex-col gap-6">
                      {/* High School */}
                      <div className="scroll-reveal-left stagger-1 group relative bg-surface/80 backdrop-blur-md border border-white/[0.06] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-8 hover:border-white/10 transition-all duration-300 card-spotlight">
                        <div className="flex-1 relative z-[2]">
                          <span className="font-code text-xs text-accent font-semibold">2019 - 2023</span>
                          <h3 className="text-lg sm:text-xl font-display font-bold text-white mt-2 mb-1">Ali Rıza Özderici Anadolu Lisesi</h3>
                          <p className="text-xs text-muted">Sayısal Bölüm Mezunu</p>
                        </div>
                        <div className="flex items-center gap-4 relative z-[2] self-end sm:self-auto">
                          <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                            <svg className="-rotate-95 w-full h-full" viewBox="0 0 100 100">
                              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="8" />
                              <circle cx="50" cy="50" r="40" fill="none" stroke="#6C63FF" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * 0.889)} strokeLinecap="round" />
                            </svg>
                            <span className="absolute text-xs sm:text-sm font-display font-bold">88.9</span>
                          </div>
                          <span className="text-[9px] sm:text-[10px] text-muted font-code uppercase">ORT.</span>
                        </div>
                      </div>

                      {/* University */}
                      <div className="scroll-reveal-left stagger-2 group relative bg-surface/80 backdrop-blur-md border border-white/[0.06] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 sm:gap-8 hover:border-white/10 transition-all duration-300 card-spotlight">
                        <div className="flex-1 relative z-[2]">
                          <span className="font-code text-xs text-accent font-semibold">2023 - Devam</span>
                          <h3 className="text-lg sm:text-xl font-display font-bold text-white mt-2 mb-1">İstanbul Aydın Üniversitesi</h3>
                          <p className="text-xs text-muted">Bilgisayar Mühendisliği (Lisans)</p>
                        </div>
                        <div className="flex items-center gap-4 relative z-[2] self-end sm:self-auto">
                          <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                            <svg className="-rotate-95 w-full h-full" viewBox="0 0 100 100">
                              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="8" />
                              <circle cx="50" cy="50" r="40" fill="none" stroke="#00F5C4" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * (3.08 / 4))} strokeLinecap="round" />
                            </svg>
                            <span className="absolute text-xs sm:text-sm font-display font-bold">3.08</span>
                          </div>
                          <span className="text-[9px] sm:text-[10px] text-muted font-code uppercase">GPA</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Skills */}
                  <div id="skills" className="lg:col-span-5 flex flex-col justify-between h-full lg:pt-28 w-full">
                    <div className="flex flex-col gap-10 mb-12">
                      {SKILL_CATEGORIES.map((cat, idx) => (
                        <div key={idx} className="scroll-reveal-right stagger-1">
                          <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-5 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            {cat.title}
                          </h3>
                          <div className="flex flex-wrap gap-2.5">
                            {cat.skills.map((skill) => (
                              <div
                                key={skill.name}
                                className="skill-pill group relative cursor-pointer flex items-center rounded-xl border border-white/[0.05] bg-surface/80 backdrop-blur-sm hover:border-accent/40 hover:bg-white/[0.02] px-3.5 sm:px-4 py-2 sm:py-2.5 transition-all duration-300"
                              >
                                <span className="text-xs font-semibold text-white/95">{skill.name}</span>
                                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 pointer-events-none transition-all duration-200 w-44 sm:w-48 text-center text-[10px] bg-bg border border-accent/30 text-white rounded p-2 shadow-2xl z-50">
                                  {skill.note}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Human Languages */}
                    <div className="scroll-reveal-right stagger-3 rounded-2xl border border-white/[0.05] bg-surface/60 backdrop-blur-md p-5 sm:p-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Diller</h4>
                      <div className="flex flex-col gap-4">
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span>Türkçe</span>
                            <span className="text-accent">Ana Dil</span>
                          </div>
                          <div className="h-1 bg-white/5 rounded overflow-hidden">
                            <div className="h-full bg-accent rounded" style={{ width: "100%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span>İngilizce</span>
                            <span className="text-accent">B2 / Profesyonel</span>
                          </div>
                          <div className="h-1 bg-white/5 rounded overflow-hidden">
                            <div className="h-full bg-accent rounded" style={{ width: "80%" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Courses Taken Grouped Accordions */}
            <section id="courses" className="py-20 md:py-24 bg-bg/90 backdrop-blur-sm relative z-20">
              <div className="container max-w-[900px] mx-auto px-6">
                <div className="scroll-reveal">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[1px] bg-accent" />
                    <span className="text-xs text-accent uppercase tracking-[0.3em] font-bold">MÜFREDAT</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-12 md:mb-16">
                    Alınan <span className="italic font-normal">Dersler</span>
                  </h2>
                </div>

                <div className="flex flex-col gap-4">
                  {COURSE_GROUPS.map((group, gIdx) => {
                    const isOpen = openAccordions.includes(gIdx);
                    return (
                      <div 
                        key={gIdx}
                        className={`scroll-reveal border rounded-2xl overflow-hidden transition-all duration-300 backdrop-blur-md ${
                          isOpen ? "border-accent/25 bg-surface/50" : "border-white/[0.05] bg-surface/20 hover:border-white/10"
                        }`}
                        style={{ transitionDelay: `${gIdx * 0.08}s` }}
                      >
                        <button
                          onClick={() => toggleAccordion(gIdx)}
                          className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer transition duration-300"
                        >
                          <span className="text-xs sm:text-sm md:text-base font-semibold text-white/95">{group.title}</span>
                          <span className={`text-accent font-code font-bold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                            <ChevronDown className="w-4 h-4" />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: "auto" }}
                              exit={{ height: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="p-5 sm:p-6 pt-0 border-t border-white/[0.03]">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  {group.courses.map((course, cIdx) => (
                                    <div 
                                      key={cIdx} 
                                      className={`flex items-center justify-between p-3.5 rounded-xl border ${
                                        course.highlight 
                                          ? "bg-accent/[0.02] border-accent/20" 
                                          : group.isOngoing 
                                            ? "bg-[#6C63FF]/[0.02] border-[#6C63FF]/20"
                                            : "bg-white/[0.01] border-white/[0.03]"
                                      }`}
                                    >
                                      <div className="pr-2">
                                        <span className={`font-code text-[9px] px-2 py-0.5 rounded ${
                                          course.highlight 
                                            ? "bg-accent/10 text-accent font-semibold" 
                                            : group.isOngoing
                                              ? "bg-[#6C63FF]/10 text-[#6C63FF] font-semibold"
                                              : "bg-white/5 text-white/70"
                                        }`}>
                                          {course.code}
                                        </span>
                                        <h4 className="text-xs font-semibold text-white/90 mt-2">{course.name}</h4>
                                      </div>
                                      
                                      <div className="flex items-center gap-2 flex-shrink-0">
                                        {group.isOngoing && <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] shadow-[0_0_8px_#6C63FF] animate-ping" />}
                                        <span className={`font-code text-xs font-bold ${
                                          course.highlight 
                                            ? "text-accent" 
                                            : group.isOngoing 
                                              ? "text-[#6C63FF] italic font-semibold"
                                              : "text-white/50"
                                        }`}>
                                          {course.grade}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* FEATURE 3: Stats section with Animated Counters */}
            <section className="py-20 md:py-24 bg-surface/60 backdrop-blur-md border-y border-white/[0.04] relative z-20 overflow-hidden">
              <div className="aurora-mesh" style={{ opacity: 0.06 }} />
              <div className="container max-w-[1000px] mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
                  {STATS.map((stat, i) => (
                    <AnimatedStat
                      key={i}
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                      color={stat.color}
                      isDecimal={stat.isDecimal}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Contact / Footer Section */}
            <section id="contact" className="relative pt-24 md:pt-32 pb-16 bg-bg/80 backdrop-blur-sm overflow-hidden flex flex-col justify-between">
              <div className="aurora-mesh" style={{ opacity: 0.1 }} />
              <div className="absolute inset-0 bg-bg/50 z-10" />

              <div className="container max-w-[1000px] mx-auto px-6 relative z-20">
                <div className="scroll-reveal flex flex-col items-center text-center mb-10 md:mb-12">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-[1px] bg-accent" />
                    <span className="text-xs text-accent uppercase tracking-[0.3em] font-bold">İLETİŞİM</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-6xl font-display font-bold text-white mb-4">
                    Bir Projeniz mi Var? <br />
                    <span className="italic font-normal">Konuşalım.</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
                  
                  {/* Left Form Info */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full text-center md:text-left w-full">
                    <div className="scroll-reveal-left">
                      <h3 className="text-xl font-display font-bold text-white mb-4">Fikirleri Kodlayalım ☕</h3>
                      <p className="text-xs sm:text-sm text-muted mb-8 leading-relaxed">
                        Staj fırsatları, heyecan verici proje ortaklıkları, teknik beyin fırtınaları veya sadece bir "merhaba" demek için bana yazabilirsin. Gelen kutumu sürekli kontrol ediyor, en kısa sürede geri dönüş yapıyorum!
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 scroll-reveal-left stagger-2 items-center md:items-start w-full">
                      <a 
                        href="mailto:ardakarataas@icloud.com" 
                        className="group flex items-center gap-4 p-4 rounded-2xl bg-surface/30 backdrop-blur-md border border-white/[0.04] hover:border-accent/30 hover:bg-surface/50 transition-all duration-300 w-full card-spotlight text-left"
                      >
                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-bg transition duration-300 relative z-[2] flex-shrink-0">
                          <Mail className="w-4 h-4 text-accent group-hover:text-bg" />
                        </div>
                        <div className="relative z-[2] overflow-hidden">
                          <span className="block text-[9px] sm:text-[10px] text-muted font-code uppercase">E-POSTA</span>
                          <span className="text-xs sm:text-sm font-semibold text-white/90 truncate block">ardakarataas@icloud.com</span>
                        </div>
                      </a>

                      <div className="flex gap-4 mt-4 justify-center md:justify-start">
                        <a 
                          href="https://github.com/Ardakaratas1" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-surface/50 backdrop-blur-sm hover:border-accent hover:text-accent transition duration-300"
                        >
                          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                        </a>
                        <a 
                          href="https://www.linkedin.com/in/arda-karataş-0b3b72292?utm_source=share_via&utm_content=profile&utm_medium=member_ios" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-surface/50 backdrop-blur-sm hover:border-accent hover:text-accent transition duration-300"
                        >
                          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Contact Form */}
                  <div className="lg:col-span-7 scroll-reveal-right w-full">
                    <form 
                      onSubmit={handleFormSubmit}
                      className="bg-surface/50 border border-white/[0.06] backdrop-blur-md rounded-3xl p-6 sm:p-8 flex flex-col gap-5 hover:border-white/[0.12] transition-all duration-300 card-spotlight"
                    >
                      <h3 className="text-lg font-semibold text-white/95 mb-1 text-left relative z-[2]">Doğrudan Mesaj Gönder</h3>
                      
                      <div className="flex flex-col gap-1.5 text-left relative z-[2]">
                        <label htmlFor="name" className="text-[10px] text-muted font-code uppercase tracking-wider">Adınız Soyadınız</label>
                        <input 
                          type="text" 
                          id="name"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Örn: Ahmet Yılmaz"
                          className="bg-black/35 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/40 text-white placeholder:text-muted/40 transition duration-300 w-full"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5 text-left relative z-[2]">
                        <label htmlFor="email" className="text-[10px] text-muted font-code uppercase tracking-wider">E-posta Adresiniz</label>
                        <input 
                          type="email" 
                          id="email"
                          value={formFormEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="Örn: ahmet@example.com"
                          className="bg-black/35 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/40 text-white placeholder:text-muted/40 transition duration-300 w-full"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5 text-left relative z-[2]">
                        <label htmlFor="message" className="text-[10px] text-muted font-code uppercase tracking-wider">Mesajınız</label>
                        <textarea 
                          id="message"
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          placeholder="Mesajınızı buraya yazabilirsiniz..."
                          rows={4}
                          className="bg-black/35 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/40 text-white placeholder:text-muted/40 transition duration-300 w-full resize-none"
                          required
                        />
                      </div>

                      {formStatus === "success" && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2 text-xs text-[#00F5C4] bg-[#00F5C4]/10 border border-[#00F5C4]/20 rounded-xl p-3 text-left relative z-[2]"
                        >
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                          <span>Mesajınız başarıyla gönderildi! En kısa sürede yanıtlayacağım.</span>
                        </motion.div>
                      )}

                      {formStatus === "error" && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-left relative z-[2]"
                        >
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span>Lütfen tüm alanları doldurun ve geçerli bir e-posta adresi yazın.</span>
                        </motion.div>
                      )}

                      <button 
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="group relative flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold bg-accent hover:opacity-95 text-bg transition duration-300 disabled:opacity-50 cursor-pointer overflow-hidden mt-2 z-[2]"
                      >
                        {formStatus === "submitting" ? (
                          <>
                            <div className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />
                            <span>Gönderiliyor...</span>
                          </>
                        ) : (
                          <>
                            <span>Mesaj Gönder</span>
                            <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                </div>

                <div className="w-full h-px bg-white/5 mb-8 mt-16" />

                <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted font-code text-center md:text-left">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_#00F5C4] animate-ping" />
                    <span>Yeni Projeler İçin Müsait</span>
                  </div>
                  <div>Built by Arda Karataş &copy; 2026</div>
                </div>
              </div>
            </section>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}