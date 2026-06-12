import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

interface SidebarLeftProps {
  currentLang: "fr" | "en";
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function SidebarLeft({ currentLang, isDarkMode, onToggleDarkMode }: SidebarLeftProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [sidebarTheme, setSidebarTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    // Scroll listener for back-to-top visibility
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // IntersectionObserver to dynamically adjust colors based on background
    const sections = document.querySelectorAll("section");
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.4
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bgAttr = entry.target.getAttribute("data-theme-bg");
          if (bgAttr === "light") {
            setSidebarTheme("light");
          } else {
            setSidebarTheme("dark");
          }
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const isFr = currentLang === "fr";
  const labelDark = isFr ? "Sombre" : "Dark";
  const labelLight = isFr ? "Clair" : "Light";
  const backToTopText = isFr ? "Retour en haut" : "Back to top";

  return (
    <div
      id="left-floating-sidebar"
      className="fixed left-4 top-[56%] -translate-y-1/2 z-[900] hidden md:flex flex-col items-center select-none pointer-events-none"
    >
      {/* Tall Narrow Capsule for Theme Selector only */}
      <div 
        className="flex flex-col items-center p-0.5 rounded-full bg-[#1c1c1e]/75 border border-white/10 select-none w-[28px] gap-0.5 shadow-lg backdrop-blur-md pointer-events-auto"
      >
        {/* Sombre Option (Moon) */}
        <button
          onClick={() => {
            if (!isDarkMode) onToggleDarkMode();
          }}
          className={`flex flex-col items-center justify-center cursor-pointer rounded-full transition-all duration-300 w-full py-2 px-0.5 circular-target ${
            isDarkMode 
              ? "bg-[#3a3a3c] text-white" 
              : "bg-transparent text-white/50 hover:text-white/80"
          }`}
          title="Toggle Dark Mode"
          aria-label="Mode sombre"
        >
          {isDarkMode && <Moon className="w-3 h-3 mb-0.5 shrink-0 animate-scale-up text-white" />}
          <span
            className="text-[8.5px] font-bold tracking-wider font-secondary"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            {labelDark}
          </span>
        </button>

        {/* Clair Option (Sun) */}
        <button
          onClick={() => {
            if (isDarkMode) onToggleDarkMode();
          }}
          className={`flex flex-col items-center justify-center cursor-pointer rounded-full transition-all duration-300 w-full py-2 px-0.5 circular-target ${
            !isDarkMode 
              ? "bg-white text-[#111115] shadow-sm" 
              : "bg-transparent text-white/50 hover:text-white/80"
          }`}
          title="Toggle Light Mode"
          aria-label="Mode clair"
        >
          {!isDarkMode && <Sun className="w-3 h-3 mb-0.5 shrink-0 animate-scale-up text-[#111115]" />}
          <span
            className="text-[8.5px] font-bold tracking-wider font-secondary"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            {labelLight}
          </span>
        </button>
      </div>

      {/* Spacer between Capsule and Back to Top */}
      <div className="h-1.5" />

      {/* Back to top label OUTSIDE capsule */}
      <button
        onClick={handleBackToTop}
        className={`flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ease-out pointer-events-auto circular-target ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
        aria-label="Retourner en haut de la page"
      >
        <span
          className={`text-[10px] font-bold tracking-widest font-secondary uppercase transition-colors duration-300 ${
            sidebarTheme === "light"
              ? "text-zinc-800 hover:text-black font-semibold"
              : "text-white/70 hover:text-white"
          }`}
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)"
          }}
        >
          {backToTopText}
        </span>
      </button>

      {/* Decorative vertical line underneath the pill */}
      <div
        className={`w-[1px] h-10 mt-3 transition-all duration-300 ease-out ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        } ${
          sidebarTheme === "light" ? "bg-black/25" : "bg-white/20"
        }`}
      />
    </div>
  );
}
