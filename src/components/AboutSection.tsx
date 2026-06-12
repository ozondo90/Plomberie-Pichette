import { useState, useEffect } from "react";
import { AboutPanelData } from "../types";
import { aboutPanelsFr, aboutPanelsEn } from "../data";
import { User, Wrench, Home, Clock, Truck, Users } from "lucide-react";

const getIconComponent = (iconClass: string) => {
  const normalized = iconClass.toLowerCase();
  if (normalized.includes("user")) return <User className="w-[18px] h-[18px]" />;
  if (normalized.includes("tool") || normalized.includes("wrench")) return <Wrench className="w-[18px] h-[18px]" />;
  if (normalized.includes("home")) return <Home className="w-[18px] h-[18px]" />;
  if (normalized.includes("clock")) return <Clock className="w-[18px] h-[18px]" />;
  if (normalized.includes("truck")) return <Truck className="w-[18px] h-[18px]" />;
  if (normalized.includes("users")) return <Users className="w-[18px] h-[18px]" />;
  return <Wrench className="w-[18px] h-[18px]" />;
};

interface AboutSectionProps {
  currentLang: "fr" | "en";
}

export default function AboutSection({ currentLang }: AboutSectionProps) {
  const panels = currentLang === "fr" ? aboutPanelsFr : aboutPanelsEn;
  
  // Default active panel index 5 (Panel 6 - Notre Équipe / Our Team) as specified in Spec 3.6
  const [activeIndex, setActiveIndex] = useState(5);
  const [crossfade, setCrossfade] = useState(true);
  const [displayedTeaser, setDisplayedTeaser] = useState(panels[5].teaser);

  // Trigger teaser crossfade when panel selection changes
  useEffect(() => {
    setCrossfade(false);
    const timer = setTimeout(() => {
      setDisplayedTeaser(panels[activeIndex].teaser);
      setCrossfade(true);
    }, 200); // half of the 400ms crossfade
    return () => clearTimeout(timer);
  }, [activeIndex, panels]);

  const activePanel = panels[activeIndex];

  return (
    <section
      id="apropos"
      className="w-full relative select-none"
      data-theme-bg="dark"
      style={{ minHeight: "520px" }}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-4 items-stretch overflow-hidden">
        
        {/* Left Column - 6 Horizontal Expanding Panels: takes up 3 cols out of 4 (75% width) */}
        <div className="lg:col-span-3 flex flex-col md:flex-row items-stretch min-h-[360px] md:min-h-[560px] overflow-hidden bg-[#161519]">
          {panels.map((panel, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={panel.id}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                className={`relative flex flex-col justify-end overflow-hidden cursor-pointer transition-all duration-700 ease-in-out select-none will-change-[flex,box-shadow] ${
                  isActive
                    ? "min-h-[220px] md:min-h-0 w-full md:w-auto"
                    : "min-h-[56px] md:min-h-0 w-full md:w-auto"
                }`}
                style={{
                  // Flex behavior: 7 when active, 1 when collapsed
                  flex: isActive ? 7 : 1,
                  minWidth: "60px",
                  // Image zoomed-in slightly when collapsed, zoomed-out when active
                  backgroundImage: `linear-gradient(${
                    isActive
                      ? "to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%"
                      : "to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%"
                  }), url(${panel.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: "1px solid #292929",
                  zIndex: isActive ? 10 : 1,
                  boxShadow: isActive
                    ? "0 20px 60px rgba(0,0,0,0.5)"
                    : "0 10px 30px rgba(0,0,0,0.3)"
                }}
              >
                {/* Active Panel bottom dark gradient inset shadow */}
                {isActive && (
                  <div
                    className="absolute inset-0 pointer-events-none transition-all duration-700 ease-in-out"
                    style={{
                      boxShadow: "inset 0 -120px 120px -80px rgba(0, 0, 0, 0.95)"
                    }}
                  />
                )}

                {/* Bottom Label Area (always rendered, slides/fades in active panel) */}
                <div className={`w-full relative flex items-center justify-start z-20 transition-all duration-300 ${
                  isActive
                    ? "p-4 md:p-6"
                    : "py-1.5 px-4 md:p-6"
                }`}>
                  {/* Icon Circle Backdrop - always visible */}
                  <div
                    className={`w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 circular-target shrink-0 transform hover:scale-110 active:scale-95 ${
                      isActive
                        ? "bg-brand-orange text-black border-none"
                        : "border-2 border-[#444] bg-[#202020]/85 backdrop-blur-md text-white"
                    }`}
                  >
                    {getIconComponent(panel.iconClass)}
                  </div>

                  {/* Text Block - slides/fades in ONLY when active */}
                  <div
                    className={`ml-3 transition-all duration-700 ease-in-out transform ${
                      isActive
                        ? "opacity-100 translate-x-0 pointer-events-auto"
                        : "opacity-0 translate-x-6 pointer-events-none w-0 overflow-hidden"
                    }`}
                  >
                    <h3 className="font-primary text-[15px] md:text-lg font-bold text-white whitespace-nowrap">
                      {panel.title}
                    </h3>
                    <p className="font-secondary text-xs text-white/75 whitespace-nowrap">
                      {panel.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column - Dark History text panel: 1 col out of 4 (25% width) */}
        <div className="lg:col-span-1 bg-[#111013] px-8 py-14 flex flex-col justify-center items-start text-left min-h-[280px] lg:min-h-full">
          <h2 className="font-primary text-2xl lg:text-3xl font-black text-white mb-4 leading-tight">
            {currentLang === "fr" ? "Notre Histoire" : "Our History"}
          </h2>

          {/* Dynamic teaser text, crossfaded, strongly clamped to exactly 3 lines */}
          <div className="w-full relative h-[4.5rem] md:h-[5.1rem] overflow-hidden mb-8">
            <p
              className={`font-secondary text-xs lg:text-[13px] text-white/70 leading-relaxed transition-opacity duration-300 ${
                crossfade ? "opacity-100" : "opacity-0"
              }`}
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden"
              }}
            >
              {displayedTeaser}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-brand-orange text-black font-secondary text-xs lg:text-sm font-bold py-3 px-6 rounded-[5px] hover:bg-brand-orange-alpha active:translate-y-0 hover:-translate-y-0.5 transition-all duration-200 shadow-sm circular-target"
          >
            {currentLang === "fr" ? "En savoir plus" : "Learn more"} <span className="ml-1">→</span>
          </a>
        </div>
        
      </div>
    </section>
  );
}
