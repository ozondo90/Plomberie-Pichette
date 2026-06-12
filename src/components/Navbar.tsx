import { useEffect, useState } from "react";
import { NavLink } from "../types";
import { Droplets, Facebook, Instagram, Youtube } from "lucide-react";

interface NavbarProps {
  currentLang: "fr" | "en";
  onChangeLang: (lang: "fr" | "en") => void;
  langLinks: NavLink[];
  isDarkMode?: boolean;
}

export default function Navbar({ currentLang, onChangeLang, langLinks, isDarkMode = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (!menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  };

  const handleMenuClick = () => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  const isFr = currentLang === "fr";
  const emergencyText = isFr ? "URGENCE PLOMBIER 24/7" : "EMERGENCY PLUMBER 24/7";

  return (
    <>
      {/* HEADER / NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 w-full h-[72px] flex items-center justify-between px-6 md:px-4 z-[1000] transition-all duration-300 ${
          scrolled && !menuOpen
            ? isDarkMode
              ? "bg-[#111013]/95 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.15)] backdrop-blur-md"
              : "bg-white/95 border-b border-zinc-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : menuOpen
            ? "bg-[#111013] border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.15)]"
            : "bg-transparent"
        }`}
      >
        {/* Left Side: Left toggle menu + Logo */}
        <div className="flex items-center gap-4">
          {/* Menu Drawer Toggle Button */}
          <button
            onClick={toggleMenu}
            className={`w-10 h-10 flex flex-col justify-center items-start gap-[5px] pl-2 px-1 rounded-full select-none cursor-pointer outline-none transition-transform duration-200 circular-target border ${
              scrolled && !menuOpen
                ? isDarkMode
                  ? "bg-white/10 hover:bg-white/20 border-white/10"
                  : "bg-black/5 hover:bg-black/10 border-black/10"
                : "bg-white/10 hover:bg-white/20 border-white/10"
            }`}
            title="Menu"
            aria-label="Ouvrir le menu de navigation"
          >
            {/* 2 black/white horizontal lines (standard & 70% width) */}
            <span className={`h-[2.5px] rounded-sm transition-all duration-300 w-6 ${scrolled && !menuOpen && !isDarkMode ? "bg-zinc-800" : "bg-white"}`} />
            <span className={`h-[2.5px] rounded-sm transition-all duration-300 w-[17px] ${scrolled && !menuOpen && !isDarkMode ? "bg-zinc-800" : "bg-white"}`} />
          </button>

          {/* Plomberie Pichette Logo */}
          <a
            href="#accueil"
            className="flex items-center cursor-pointer select-none circular-target"
            aria-label="Plomberie Pichette — Accueil"
          >
            <img
              src="https://res.cloudinary.com/dh9lweo5j/image/upload/v1781273476/plomberie-pichette-primary-logo_tpjkt4.png"
              alt="Plomberie Pichette Logo"
              className="h-10 sm:h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>
        </div>

        {/* Center: Navigation links - desktop only */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Direct main navigation link list"
        >
          {langLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              className={`font-secondary font-medium text-sm transition-colors duration-150 relative cursor-pointer hover:text-brand-orange circular-target ${
                link.id === "accueil"
                  ? "text-brand-orange"
                  : scrolled && !menuOpen
                  ? isDarkMode
                    ? "text-white/90 hover:text-brand-orange"
                    : "text-zinc-800 hover:text-brand-orange"
                  : "text-white/90 hover:text-brand-orange"
              }`}
            >
              {link.label}
              {link.id === "accueil" && (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-orange" />
              )}
            </a>
          ))}
        </nav>

        {/* Right Side: Language Switcher + Emergency CTA Button */}
        <div className="flex items-center gap-6">
          {/* Sliding Language Switcher Circle */}
          <div
            className={`relative flex items-center border rounded-full py-1 px-[3px] select-none text-[11px] font-bold tracking-wider cursor-pointer transition-colors duration-300 ${
              scrolled && !menuOpen
                ? isDarkMode
                  ? "bg-[#202020] border-white/10"
                  : "bg-zinc-100 border-zinc-200"
                : "bg-[#202020] border-white/10"
            }`}
            style={{ width: "66px", height: "30px" }}
          >
            {/* Sliding backdrop chip indicator */}
            <div
              className="absolute top-[2px] bottom-[2px] w-[27px] bg-brand-orange rounded-full transition-all duration-300 ease-out"
              style={{
                left: isFr ? "3px" : "33px"
              }}
            />

            {/* FR option */}
            <button
              onClick={() => onChangeLang("fr")}
              className={`relative z-10 w-[27px] h-full flex items-center justify-center font-primary text-[10px] uppercase font-bold transition-colors circular-target ${
                isFr
                  ? "text-white"
                  : scrolled && !menuOpen
                  ? isDarkMode
                    ? "text-white/50 hover:text-white"
                    : "text-zinc-500 hover:text-zinc-800"
                  : "text-white/50 hover:text-white"
              }`}
              aria-label="Changer vers le Français"
            >
              FR
            </button>

            {/* EN option */}
            <button
              onClick={() => onChangeLang("en")}
              className={`relative z-10 w-[27px] h-full flex items-center justify-center font-primary text-[10px] uppercase font-bold transition-colors circular-target ${
                !isFr
                  ? "text-white"
                  : scrolled && !menuOpen
                  ? isDarkMode
                    ? "text-white/50 hover:text-white"
                    : "text-zinc-500 hover:text-zinc-800"
                  : "text-white/50 hover:text-white"
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
          </div>

          {/* Emergency CTA button with pulse glow */}
          <a
            href="tel:4186817378"
            className="hidden sm:inline-flex items-center justify-center text-[11.5px] font-secondary font-black tracking-widest text-black bg-brand-blue border border-brand-blue h-[38px] px-4 rounded-[5px] transition-all relative overflow-hidden group hover:scale-[1.02] circular-target"
            style={{
              animation: "pulse-ring 2s infinite"
            }}
          >
            {emergencyText}
          </a>
        </div>
      </header>

      {/* FULLSCREEN OVERLAY MENU DRAWERS (SPEC 2.2) */}
      <div
        style={{
          transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
          backdropFilter: menuOpen ? "blur(15px)" : "none",
          transition: "transform 350ms cubic-bezier(0.25, 1, 0.5, 1)"
        }}
        className="fixed inset-0 w-full h-[100vh] z-[2000] bg-[#111013]/96 flex flex-col justify-between p-8 md:p-14 overflow-y-auto"
      >
        {/* Large Faucet Watermark Emblem */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none text-white/5">
          <Droplets className="w-80 h-80" />
        </div>

        {/* Top bar inside drawer: Close Toggle icon */}
        <div className="flex justify-between items-center w-full z-10">
          <button
            onClick={toggleMenu}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white cursor-pointer group circular-target"
            aria-label="Fermer le menu de navigation"
          >
            <span className="text-2xl font-light transform group-hover:rotate-90 transition-transform duration-200">
              ×
            </span>
          </button>

          {/* Drawer small logo watermark */}
          <span className="text-white/20 italic font-bold tracking-wider font-primary text-xs">
            PLOMBERIE PICHETTE INC.
          </span>
        </div>

        {/* Center menu lists: Left Alignment column */}
        <div className="flex flex-col items-start gap-4 z-10 pt-8 pl-4 lg:pl-12">
          {langLinks.map((link, idx) => (
            <div key={link.id} className="relative group/item flex items-start">
              {/* superscript numbers */}
              <span className="font-secondary text-[10px] font-bold text-brand-orange mr-2 transition-all mt-1.5 opacity-60">
                0{idx + 1}
              </span>
              <a
                href={link.url}
                onClick={handleMenuClick}
                className="font-primary text-3xl md:text-5xl font-extrabold text-white hover:text-brand-orange hover:pl-2 transition-all duration-300 cursor-pointer"
              >
                {link.label}
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Menu Drawer Footer container */}
        <div className="w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pt-8 border-t border-white/5 z-10">
          <div className="flex flex-wrap items-start gap-12 text-left">
            {/* Block 1 */}
            <div className="flex flex-col gap-1.5">
              <h4 className="font-secondary text-xs uppercase font-extrabold text-brand-orange tracking-wider">
                {isFr ? "Contactez-nous" : "Contact Us"}
              </h4>
              <p className="font-secondary text-sm text-white/70">Québec, QC, Canada</p>
              <a href="tel:4186817378" className="font-secondary text-sm text-white/80 hover:text-white circular-target">
                Tél: (418) 681-7378
              </a>
            </div>

            {/* Block 2 */}
            <div className="flex flex-col gap-1.5">
              <h4 className="font-secondary text-xs uppercase font-extrabold text-brand-orange tracking-wider">
                {isFr ? "Demandes professionnelles" : "Business Inquiries"}
              </h4>
              <p className="font-secondary text-sm text-white/70">ppichette@plomberiepichette.ca</p>
              <a href="tel:4186817378" className="font-secondary text-sm text-white/80 hover:text-white circular-target">
                Tél: (418) 681-7378
              </a>
            </div>
          </div>

          {/* Social icons group */}
          <div className="flex items-center gap-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-white hover:scale-110 transition-transform circular-target"
              aria-label="Nous suivre sur Facebook"
            >
              <Facebook className="w-5 h-5 animate-none" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-white hover:scale-110 transition-transform circular-target"
              aria-label="Nous suivre sur Instagram"
            >
              <Instagram className="w-5 h-5 animate-none" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-white hover:scale-110 transition-transform circular-target"
              aria-label="Nous suivre sur YouTube"
            >
              <Youtube className="w-5 h-5 animate-none" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
