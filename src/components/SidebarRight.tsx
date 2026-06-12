import { useEffect, useState } from "react";

interface SidebarRightProps {
  currentLang: "fr" | "en";
}

export default function SidebarRight({ currentLang }: SidebarRightProps) {
  const [sidebarTheme, setSidebarTheme] = useState<"light" | "dark">("dark");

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

  const isFr = currentLang === "fr";
  const followUsLabel = isFr ? "Suivez-nous" : "Follow us";

  return (
    <div
      id="right-floating-sidebar"
      className="fixed top-1/2 -translate-y-1/2 z-[900] hidden md:block select-none pointer-events-none"
      style={{ right: "16px" }}
    >
      <div
        className={`inline-block whitespace-nowrap font-secondary text-[11px] font-semibold tracking-widest pointer-events-auto transition-colors duration-300 ${
          sidebarTheme === "light" ? "text-[#24262B]" : "text-white"
        }`}
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)"
        }}
      >
        <span>{followUsLabel} — </span>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-brand-orange transition-colors duration-150 inline-block px-1 cursor-pointer pointer-events-auto"
        >
          Fb.
        </a>
        <span className="mx-0.5">/</span>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-brand-orange transition-colors duration-150 inline-block px-1 cursor-pointer pointer-events-auto"
        >
          Ig.
        </a>
        <span className="mx-0.5">/</span>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-brand-orange transition-colors duration-150 inline-block px-1 cursor-pointer pointer-events-auto"
        >
          Yt.
        </a>
      </div>
    </div>
  );
}
