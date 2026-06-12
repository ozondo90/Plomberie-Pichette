import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";
import AboutSection from "./components/AboutSection";
import NewsCard from "./components/NewsCard";
import AccordionItem from "./components/AccordionItem";
import CustomCursor from "./components/CustomCursor";
import {
  ShieldCheck,
  MapPin,
  Home,
  Wrench,
  Droplet,
  Activity,
  Play,
  Star,
  MessageSquare,
  Mail,
  Droplets
} from "lucide-react";

const getServiceIconComponent = (iconClass: string, isDarkMode: boolean) => {
  const normalized = iconClass.toLowerCase();
  const iconColorClass = isDarkMode ? "text-white" : "text-brand-orange";
  if (normalized.includes("home")) return <Home className={`${iconColorClass} w-12 h-12 shrink-0`} />;
  if (normalized.includes("map") || normalized.includes("water") || normalized.includes("line-basic-map")) return <Droplet className={`${iconColorClass} w-12 h-12 shrink-0`} />;
  if (normalized.includes("todo") || normalized.includes("installation")) return <Wrench className={`${iconColorClass} w-12 h-12 shrink-0`} />;
  if (normalized.includes("faucet") || normalized.includes("clogging")) return <Activity className={`${iconColorClass} w-12 h-12 shrink-0`} />;
  return <Wrench className={`${iconColorClass} w-12 h-12 shrink-0`} />;
};

import {
  translations,
  serviceItemsFr,
  serviceItemsEn,
  accordionDataFr,
  accordionDataEn,
  projectPanelsFr,
  projectPanelsEn,
  newsCardsFr,
  newsCardsEn,
  testimonialsFr,
  testimonialsEn
} from "./data";

export default function App() {
  const [currentLang, setCurrentLang] = useState<"fr" | "en">("fr");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [activeAccordionId, setActiveAccordionId] = useState<string | null>("urgences");
  const [lightboxVideo, setLightboxVideo] = useState<string | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Auto-play the background video reliably on mount
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Hero background video autoplay failed/blocked: ", err);
        });
      }
    }
  }, []);

  // Manage Dark Mode styles
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Infinite carousel ticker logic for Testimonials review cards
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard navigation for video lightbox overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxVideo(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const changeLang = (lang: "fr" | "en") => {
    setCurrentLang(lang);
    document.documentElement.lang = lang;
  };

  const currentFr = currentLang === "fr";
  const t = translations[currentLang];
  const servicesList = currentFr ? serviceItemsFr : serviceItemsEn;
  const accordionList = currentFr ? accordionDataFr : accordionDataEn;
  const projectList = currentFr ? projectPanelsFr : projectPanelsEn;
  const newsList = currentFr ? newsCardsFr : newsCardsEn;
  const testimonials = currentFr ? testimonialsFr : testimonialsEn;

  return (
    <div className={`min-h-screen bg-white transition-colors duration-300 font-secondary text-slate-800 selection:bg-brand-orange selection:text-black`}>
      {/* 2.11 Global Native Cursor Enhancement */}
      <CustomCursor />

      {/* 2.12 Floating Left Settings Ribbon (Dark mode & Scroll back-to-top tracker) */}
      <SidebarLeft
        currentLang={currentLang}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      {/* 2.13 Floating Right Social Media Ribbon ("Suivez-nous") */}
      <SidebarRight currentLang={currentLang} />

      {/* 2.1 & 2.2 Global sticky navigation header & Fullpage Overlay menu drawer */}
      <Navbar
        currentLang={currentLang}
        onChangeLang={changeLang}
        langLinks={t.navLinks}
        isDarkMode={isDarkMode}
      />

      <main className="w-full relative">
        {/* ==================================================================== */}
        {/* 3.1 HERO SECTION & 2.14 FLOATING INFO CIRCLE                         */}
        {/* ==================================================================== */}
        <section
          id="accueil"
          className="relative w-full h-[100vh] isolate"
          data-theme-bg="dark"
          style={{ overflow: "visible" }} // Let the circle flow cleanly over the folds
        >
          {/* Full viewport background cinematic water faucet loop video */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-10"
            style={{ objectFit: "cover", width: "100%", height: "100%" }}
          >
            <source
              src="https://res.cloudinary.com/dh9lweo5j/video/upload/v1781272610/hero-background_gbx8lj.mp4"
              type="video/mp4"
            />
          </video>
          {/* Background tint darken overlay layer */}
          <div className="absolute inset-0 bg-black/45 z-20" />

          {/* Container wrapper for absolute circle aligning */}
          <div className="w-full max-w-[1300px] h-full mx-auto px-6 md:px-12 relative flex items-center justify-end z-30 transition-all">
            {/* 2.14 Hero Info Circle */}
            <div
              className="absolute right-4 lg:right-[8%] top-[122px] w-[92vw] sm:w-[500px] md:w-[580px] lg:w-[640px] aspect-square rounded-full bg-brand-blue-alpha backdrop-blur-[3px] flex flex-col justify-center items-center text-center p-5 sm:p-14 md:p-16 text-white overflow-hidden transition-all duration-500 scale-in-animation shadow-lg"
              style={{
                // Let the bottom overflow out under the services fold section
                maxHeight: "none"
              }}
            >
              {/* Inner container to shift content upward inside the circle */}
              <div className="flex flex-col items-center justify-center translate-y-0 sm:-translate-y-10 md:-translate-y-16 lg:-translate-y-20 w-full">
                {/* Inner Circle Information column stack */}
                <h2 className="font-primary text-lg sm:text-xl lg:text-2xl font-black mb-1 md:mb-2 text-white/95">
                  Plomberie Pichette Inc.
                </h2>
                
                <a
                  href="tel:4186817378"
                  className="font-primary text-2xl sm:text-4xl lg:text-[44px] font-black underline decoration-white/30 decoration-2 underline-offset-4 hover:decoration-brand-blue select-all cursor-pointer transition-colors block mb-3 md:mb-4 lg:mb-5 circular-target"
                >
                  (418) 681-7378
                </a>

                <p className="font-secondary text-base lg:text-lg font-bold">
                  {currentFr ? "Services de plomberie 24/7" : "Plumbing services 24/7"}
                </p>
                
                <p className="font-secondary text-base lg:text-lg font-medium italic mt-0.5 mb-4 md:mb-6">
                  {currentFr ? "Moins de 30 minutes pour arriver!" : "Under 30 minutes response time!"}
                </p>

                {/* Certified mark */}
                <div className="flex items-center gap-1.5 mb-6 md:mb-8 text-xs lg:text-sm font-semibold tracking-wide bg-dark-bg/65 backdrop-blur-md px-3.5 py-1.5 rounded-full select-none border border-white/10">
                  <ShieldCheck className="text-[#61CE70] w-5 h-5 shrink-0" />
                  {currentFr ? "Certifié et Assuré CMMTQ" : "Fully Certified & Insured CMMTQ"}
                </div>

                {/* Black Emergency button inside circle with pulse ring */}
                <a
                  href="tel:4186817378"
                  className="w-[85%] max-w-[320px] text-center bg-dark-bg hover:bg-brand-orange text-brand-blue hover:text-black font-secondary text-[12px] md:text-[13px] font-black tracking-widest uppercase border-2 border-brand-blue/60 hover:border-brand-orange rounded-[5px] py-4 px-6 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.35)] select-none cursor-pointer circular-target"
                  style={{
                    animation: "pulse-ring 2s infinite"
                  }}
                >
                  {t.emergencyBtn}
                </a>

                {/* Low layer address details */}
                <div className="mt-5 md:mt-6 text-[11.5px] text-white/70 tracking-widest font-secondary uppercase select-none flex items-center justify-center gap-1">
                  <MapPin className="text-brand-orange w-4 h-4 shrink-0" />
                  Montréal, QC, Canada
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.2 SERVICES SECTION (2-Column Desktop Grid)                        */}
        {/* ==================================================================== */}
        <section
          id="services"
          className={`relative w-full z-20 py-20 lg:py-28 transition-colors duration-300 ${
            isDarkMode ? "bg-dark-bg" : "bg-light-bg border-b border-zinc-200/50"
          }`}
          data-theme-bg={isDarkMode ? "dark" : "light"}
        >
          <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left column content: Sticky label + header + alert action button */}
              <div className="lg:col-span-5 flex flex-col items-start text-left lg:sticky lg:top-28">
                <span className={`font-secondary text-xs font-black tracking-[0.14em] mb-4 select-none ${
                  isDarkMode ? "text-white/50" : "text-zinc-500"
                }`}>
                  {t.servicesLabel}
                </span>
                
                <h2 className={`font-primary text-3xl md:text-[44px] leading-[1.12] font-black mb-8 pr-4 ${
                  isDarkMode ? "text-white" : "text-zinc-900"
                }`}>
                  {t.servicesTitle}
                </h2>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center bg-brand-orange text-black font-secondary text-xs sm:text-sm font-black tracking-wider sm:tracking-widest uppercase py-3.5 px-5 sm:py-4 sm:px-8 rounded-[5px] hover:bg-brand-orange-alpha hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-md circular-target cursor-pointer whitespace-nowrap"
                >
                  {t.servicesCta}
                </a>
              </div>

              {/* Right column content: Intro paragraph + 2x2 Services Grid layout */}
              <div className="lg:col-span-7 flex flex-col items-start">
                <p className={`font-secondary text-base lg:text-lg leading-[1.65] font-medium mb-12 text-left ${
                  isDarkMode ? "text-white" : "text-zinc-700"
                }`}>
                  {t.servicesIntro}
                </p>

                {/* 2x2 services item grids */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-14 w-full">
                  {servicesList.map((service) => (
                    <div
                      key={service.id}
                      className="group flex flex-col items-start text-left select-none"
                    >
                      {/* Interactive outline brand-icon */}
                      <div className={`w-[60px] h-[60px] flex items-center justify-center rounded-sm mb-6 group-hover:scale-110 transition-all duration-300 ${
                        isDarkMode ? "bg-white/5" : "bg-white border border-zinc-200 shadow-sm hover:border-brand-orange/35"
                      }`}>
                        {getServiceIconComponent(service.iconClass, isDarkMode)}
                      </div>
                      
                      {/* Bold item heading */}
                      <h3 className={`font-primary text-[20px] font-black mb-3 ${
                        isDarkMode ? "text-white" : "text-zinc-900"
                      }`}>
                        {service.title}
                      </h3>

                      {/* Content details body paragraph */}
                      <p className={`font-secondary text-[14.5px] leading-relaxed ${
                        isDarkMode ? "text-[#82838C]" : "text-zinc-500"
                      }`}>
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.3 WHY CHOOSE US SECTION (With selective Toggler Accordion)        */}
        {/* ==================================================================== */}
        <section
          id="why-choose-us"
          className={`relative w-full py-20 lg:py-28 transition-colors duration-300 ${
            isDarkMode ? "bg-dark-bg" : "bg-white"
          }`}
          data-theme-bg={isDarkMode ? "dark" : "light"}
        >
          <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              
              {/* Left Column Stack: title + subtitle + Black estimate CTA */}
              <div className="flex flex-col items-start text-left">
                <h2 className={`font-primary text-3xl md:text-[36px] leading-snug font-black mb-6 ${
                  isDarkMode ? "text-white" : "text-[#000]"
                }`}>
                  {t.whyTitle}
                </h2>
                
                <p className={`font-primary text-lg md:text-[23px] leading-[1.3] font-bold mb-10 max-w-[560px] ${
                  isDarkMode ? "text-zinc-300" : "text-black"
                }`}>
                  {t.whySubtitle}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center font-secondary text-[13px] font-black tracking-widest uppercase py-4 px-8 rounded-[5px] transition-all duration-200 shadow-sm bg-brand-orange text-black hover:bg-brand-orange-alpha hover:-translate-y-0.5 active:translate-y-0 circular-target"
                >
                  {t.whyCta}
                </a>
              </div>

              {/* Right Column Stack: Accordions - target only on buttons */}
              <div className="flex flex-col items-stretch">
                {accordionList.map((item) => (
                  <AccordionItem
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    content={item.content}
                    isOpen={activeAccordionId === item.id}
                    onToggle={() =>
                      setActiveAccordionId(activeAccordionId === item.id ? null : item.id)
                    }
                  />
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.4 VIDEO CTA BANNERS (2-Column edge-to-edge layout)                */}
        {/* ==================================================================== */}
        <section
          id="video"
          className="relative w-full bg-[#111013] overflow-hidden"
          data-theme-bg="dark"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {projectList.map((panel) => (
              <div
                key={panel.id}
                className="relative h-[280px] sm:h-[360px] md:h-[420px] w-full overflow-hidden group cursor-pointer"
                onClick={() => setLightboxVideo(panel.videoUrl)}
              >
                {/* Background image panel: zoom in on hover */}
                <div
                  className="absolute inset-0 transition-transform duration-[600ms] ease-out bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${panel.bgImage})`
                  }}
                />

                {/* Direct background tone overlay class */}
                <div className={`absolute inset-0 transition-opacity duration-500 ease-out z-0 ${panel.overlayClass} group-hover:opacity-10`} />

                {/* Inner label and button block */}
                <div className="absolute inset-0 p-8 sm:p-12 md:p-14 flex flex-col justify-center items-start text-left z-10">
                  
                  {/* Large modern heading */}
                  <h3 className="font-primary text-2xl sm:text-3xl font-black text-white leading-tight max-w-[480px] mb-8 group-hover:translate-x-1.5 transition-transform duration-300">
                    {panel.title}
                  </h3>

                  {/* Play circle trigger: Spec 2.9 */}
                  <div className="flex items-center gap-4">
                    
                    {/* Ring-flashing circular button */}
                    <div className="relative w-[52px] h-[52px] flex items-center justify-center rounded-full bg-brand-orange text-black border-none group-hover:scale-110 group-hover:bg-white transition-all duration-300 shadow-md circular-target">
                      <div className="play-ripple absolute inset-0 rounded-full border border-brand-orange/40 opacity-60 pointer-events-none" />
                      <Play className="w-4 h-4 fill-current pl-0.5 group-hover:text-brand-orange transition-colors" />
                    </div>

                    {/* Bottom visual helper description */}
                    <span className="font-secondary text-xs sm:text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                      {currentFr ? "Voir la vidéo du projet" : "Watch project video"}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.5 TESTIMONIAL INVITE SECTION (Pure-centered block)                */}
        {/* ==================================================================== */}
        <section
          id="reviews-invite"
          className={`relative w-full py-20 transition-colors duration-300 overflow-hidden ${
            isDarkMode ? "bg-dark-bg" : "bg-white"
          }`}
          data-theme-bg={isDarkMode ? "dark" : "light"}
        >
          <div className="w-full max-w-[640px] mx-auto px-6 text-center flex flex-col items-center">
            
            {/* Stars score */}
            <div className="flex justify-center items-center gap-1 mb-3 text-[#fcb900]">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="w-5 h-5 fill-current text-[#fcb900]" />
              ))}
            </div>

            <p className={`font-secondary text-xs md:text-sm font-semibold tracking-wide uppercase mb-3 ${
              isDarkMode ? "text-white/50" : "text-[#82838C]"
            }`}>
              {t.testimonialInviteStarsLabel}
            </p>

            <h2 className={`font-primary text-3xl md:text-[44px] md:whitespace-nowrap font-black leading-tight mb-6 ${
              isDarkMode ? "text-white" : "text-black"
            }`}>
              {t.testimonialInviteTitle}
            </h2>

            <p className={`font-secondary text-sm md:text-base leading-relaxed mb-8 ${
              isDarkMode ? "text-zinc-300" : "text-[#82838C]"
            }`}>
              {t.testimonialInviteBody}
            </p>

            {/* Solid button to review page */}
            <a
              href="https://google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-brand-orange text-black font-secondary text-sm font-bold tracking-wide py-4.5 px-10 rounded-[5px] hover:bg-brand-orange-alpha hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-sm circular-target"
            >
              {t.testimonialInviteCta}
            </a>

          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.6 ABOUT / OUR STORY SECTION (6-panel accordion mosaic block)       */}
        {/* ==================================================================== */}
        <AboutSection currentLang={currentLang} />

        {/* ==================================================================== */}
        {/* 3.7 RECENT NEWS SECTION (Under 3D Perspectives)                     */}
        {/* ==================================================================== */}
        <section
          id="news"
          className={`relative w-full py-16 transition-colors duration-300 overflow-hidden ${
            isDarkMode ? "bg-dark-bg" : "bg-white"
          }`}
          data-theme-bg={isDarkMode ? "dark" : "light"}
        >
          <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12">
            
            <h2 className={`font-primary text-2xl md:text-3xl lg:text-[38px] font-black text-left mb-10 ${
              isDarkMode ? "text-white" : "text-[#000]"
            }`}>
              {t.newsLabel}
            </h2>

            {/* 3 column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {newsList.map((card) => (
                <NewsCard key={card.id} card={card} currentLang={currentLang} />
              ))}
            </div>

          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.8 CLIENT TESTIMONIALS CAROUSEL SECTION                            */}
        {/* ==================================================================== */}
        <section
          id="testimonials"
          className={`relative w-full py-20 transition-colors duration-300 ${
            isDarkMode ? "bg-dark-bg" : "bg-light-bg border-t border-b border-zinc-200/50"
          }`}
          data-theme-bg={isDarkMode ? "dark" : "light"}
        >
          <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12 text-center flex flex-col items-center">
            
            <span className="font-secondary text-xs font-black tracking-widest text-brand-orange uppercase mb-4">
              {t.testimonialsLabel}
            </span>

            <h2 className={`font-primary text-3xl md:text-[44px] leading-tight font-black mb-6 ${
              isDarkMode ? "text-white" : "text-zinc-900"
            }`}>
              {t.testimonialsTitle1} <br /> {t.testimonialsTitle2}
            </h2>

            <p className={`font-secondary text-sm md:text-base leading-relaxed max-w-[640px] mb-14 ${
              isDarkMode ? "text-white/70" : "text-zinc-600"
            }`}>
              {t.testimonialsIntro}
            </p>

            {/* Auto scrolling flex carousel track */}
            <div className="w-full overflow-hidden relative">
              <div
                className="flex items-stretch gap-6 transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${carouselIndex * (100 / (window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3.05))}%`
                }}
              >
                {testimonials.map((test) => (
                  <div
                    key={test.id}
                    className={`w-full md:w-[48%] lg:w-[32%] shrink-0 text-left rounded-[5px] p-6 flex flex-col justify-between shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group select-none ${
                      isDarkMode ? "bg-dark-card border border-white/5" : "bg-white border border-zinc-200/60"
                    }`}
                  >
                    {/* Upper card: reviewer info initials avatar representation */}
                    <div>
                      <div className="flex items-center gap-3 mb-5">
                        {/* avatar */}
                        <div className={`w-11 h-11 flex items-center justify-center rounded-full text-white font-secondary font-black text-sm ${test.initialsBg}`}>
                          {test.initials}
                        </div>
                        {/* reviewer metadata */}
                        <div className="flex flex-col items-start leading-[1.3] text-left">
                          <span className={`font-secondary font-extrabold text-[15px] ${
                            isDarkMode ? "text-white" : "text-[#24262B]"
                          }`}>
                            {test.name}
                          </span>
                          <span className={`font-secondary text-[11px] ${
                            isDarkMode ? "text-white/50" : "text-[#82838C]"
                          }`}>
                            {test.role}
                          </span>
                        </div>
                      </div>

                      {/* Content block */}
                      <p className={`font-secondary text-[13.5px] leading-relaxed mb-6 select-text select-all ${
                        isDarkMode ? "text-zinc-300" : "text-[#555]"
                      }`}>
                        "{test.content}"
                      </p>
                    </div>

                    {/* Lower card rating row */}
                    <div className={`flex items-center justify-between mt-auto pt-4 border-t ${
                      isDarkMode ? "border-white/5" : "border-slate-100"
                    }`}>
                      <div className="flex gap-1 text-[#fcb900]">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current text-[#fcb900]" />
                        ))}
                      </div>
                      <span className={`font-primary text-[12.5px] font-black select-none ${
                        isDarkMode ? "text-white" : "text-black"
                      }`}>
                        {test.score}
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Visual Indicators slider trackers */}
            <div className="flex items-center justify-center gap-3 mt-10 select-none">
              {[0, 1, 2, 3].map((index) => (
                <button
                  key={index}
                  onClick={() => setCarouselIndex(index)}
                  className={`h-2 rounded-full cursor-pointer transition-all duration-300 circular-target ${
                    carouselIndex === index ? "w-8 bg-brand-orange" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Aller au groupe de témoignages ${index + 1}`}
                />
              ))}
            </div>

          </div>
        </section>

        {/* ==================================================================== */}
        {/* 3.9 CONTACT & MAP SECTION                                            */}
        {/* ==================================================================== */}
        <section
          id="contact"
          className={`relative w-full py-20 transition-colors duration-300 ${
            isDarkMode ? "bg-dark-bg border-b border-white/5" : "bg-white border-b border-slate-100"
          }`}
          data-theme-bg={isDarkMode ? "dark" : "light"}
        >
          <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-12 gap-8 items-stretch">
              
              {/* Column 1: Google Map (50% wide on desktop, 12 columns span 6) */}
              <div className={`xl:col-span-6 w-full h-[320px] md:h-[400px] lg:h-auto min-h-[320px] relative rounded-md overflow-hidden ${
                isDarkMode ? "bg-zinc-900 border border-zinc-800" : "bg-slate-100 border border-slate-200"
              }`}>
                <iframe
                  title="Plomberie Pichette Adresse Map"
                  src="https://maps.google.com/maps?q=965%20Avenue%20Godin,%20Quebec,%20QC,%20Canada&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-md placeholder-zinc-800"
                />
              </div>

              {/* Column 2: Contact Card block (25% on desktop wide, spans 3) */}
              <div className={`xl:col-span-3 p-8 rounded-lg flex flex-col items-center justify-center text-center border transition-all duration-300 ${
                isDarkMode ? "bg-dark-card border-white/5 text-white" : "bg-light-bg border-slate-200 text-dark-text"
              }`}>
                
                {/* circle backdrop icon */}
                <div className={`w-14 h-14 flex items-center justify-center rounded-full mb-6 ${
                  isDarkMode ? "bg-zinc-800 text-zinc-300" : "bg-slate-200/50 text-[#24262B]"
                }`}>
                  <MessageSquare className="w-5 h-5" />
                </div>

                <h3 className={`font-primary text-lg md:text-xl font-bold mb-4 ${
                  isDarkMode ? "text-white" : "text-[#24262B]"
                }`}>
                  {t.contactHeading}
                </h3>

                <p className={`font-secondary text-sm mb-1.5 font-medium ${
                  isDarkMode ? "text-zinc-400" : "text-[#82838C]"
                }`}>
                  {t.contactEmail}
                </p>

                <a
                  href="tel:4186817378"
                  className={`font-secondary text-base font-black mb-8 block cursor-pointer circular-target transition-colors duration-150 ${
                    isDarkMode ? "text-zinc-200 hover:text-white" : "text-dark-text hover:text-brand-orange"
                  }`}
                >
                  {t.contactPhone}
                </a>

                {/* Subblock office hours */}
                <div className="flex flex-col items-center leading-tight">
                  <span className={`text-[12.5px] font-semibold tracking-wide uppercase mb-0.5 ${
                    isDarkMode ? "text-zinc-400" : "text-dark-text"
                  }`}>
                    {currentFr ? "Heures d'assistance :" : "Emergency Hours :"}
                  </span>
                  <span className="text-[12.5px] font-bold text-brand-blue tracking-wide uppercase">
                    {t.contactHours}
                  </span>
                </div>

              </div>

              {/* Column 3: Address Card block (25% on desktop wide, spans 3) */}
              <div className={`xl:col-span-3 p-8 rounded-lg flex flex-col items-center justify-center text-center border transition-all duration-300 ${
                isDarkMode ? "bg-dark-card border-white/5 text-white" : "bg-light-bg border-slate-200 text-dark-text"
              }`}>
                
                {/* circle backdrop icon */}
                <div className={`w-14 h-14 flex items-center justify-center rounded-full mb-6 ${
                  isDarkMode ? "bg-zinc-800 text-zinc-300" : "bg-slate-200/50 text-[#24262B]"
                }`}>
                  <Mail className="w-5 h-5" />
                </div>

                <h3 className={`font-primary text-lg md:text-xl font-bold mb-4 ${
                  isDarkMode ? "text-white" : "text-[#24262B]"
                }`}>
                  Plomberie Pichette Inc.
                </h3>

                <p className={`font-secondary text-sm mb-8 font-medium ${
                  isDarkMode ? "text-zinc-400" : "text-[#82838C]"
                }`}>
                  Québec
                </p>

                {/* Styled bold coordinates block layout */}
                <div className={`font-secondary text-sm md:text-base font-black leading-relaxed block select-text select-all ${
                  isDarkMode ? "text-zinc-200" : "text-[#24262B]"
                }`}>
                  965, avenue Godin <br />
                  Québec, QC, G1M 2X9 <br />
                  Canada
                </div>

              </div>

            </div>
          </div>
        </section>
      </main>

      {/* ==================================================================== */}
      {/* 2.10 FOOTER SECTION                                                  */}
      {/* ==================================================================== */}
      <footer className="w-full relative bg-dark-card pt-14 pb-8" data-theme-bg="dark">
        <div className="w-full max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-14 text-left">
            
            {/* Column 1: Brand Logo & Abbreviation social labels links */}
            <div className="flex flex-col items-start gap-5">
              <a
                href="#accueil"
                className="flex items-center cursor-pointer circular-target"
                aria-label="Plomberie Pichette — Accueil"
              >
                <img
                  src="https://res.cloudinary.com/dh9lweo5j/image/upload/v1781282742/plomberie-pichette-secondary-logo_adcjiw.png"
                  alt="Plomberie Pichette Logo"
                  className="h-10 sm:h-12 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>

              {/* plain abbreviation social links */}
              <div className="text-xs text-white/50 font-secondary mt-1">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors py-1 inline-block circular-target"
                >
                  Fb.
                </a>
                <span className="mx-2">/</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors py-1 inline-block circular-target"
                >
                  Ig.
                </a>
                <span className="mx-2">/</span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors py-1 inline-block circular-target"
                >
                  Yt.
                </a>
              </div>
            </div>

            {/* Column 2: Rapid links */}
            <div className="flex flex-col items-start">
              <h4 className="font-secondary text-[13.5px] font-extrabold text-white mb-4">
                {currentFr ? "Liens rapides" : "Quick links"}
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs text-white/60 font-secondary">
                <li>
                  <a href="#apropos" className="hover:text-white transition-colors circular-target">
                    {currentFr ? "Histoire" : "Our Story"}
                  </a>
                </li>
                <li>
                  <a href="#accueil" className="hover:text-white transition-colors circular-target">
                    {currentFr ? "Foire aux questions (FAQ)" : "Frequently Asked Questions"}
                  </a>
                </li>
                <li className="leading-relaxed max-w-[220px]">
                  <a href="#why-choose-us" className="hover:text-white transition-colors circular-target">
                    {currentFr
                      ? "Pourquoi faire appel à un plombier certifié de la CMMTQ au Québec"
                      : "Why hire a CMMTQ certified plumber in Quebec"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Notre mission */}
            <div className="flex flex-col items-start">
              <h4 className="font-secondary text-[13.5px] font-extrabold text-white mb-4">
                {currentFr ? "Notre mission" : "Our mission"}
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs text-white/60 font-secondary">
                <li>
                  <a href="#apropos" className="hover:text-white transition-colors circular-target">
                    {currentFr ? "Énoncé de mission" : "Mission statement"}
                  </a>
                </li>
                <li>
                  <a href="#video" className="hover:text-white transition-colors circular-target">
                    {currentFr ? "Vidéos" : "Project Clips"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Red CTA button - nothing else */}
            <div className="flex flex-col justify-start items-start">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-brand-orange text-black font-secondary text-xs md:text-sm font-black tracking-widest uppercase whitespace-nowrap py-3.5 px-6 rounded-[5px] hover:bg-brand-orange-alpha hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-sm circular-target"
              >
                {t.demanderDevis} <span className="ml-[6px]">→</span>
              </a>
            </div>

          </div>

          {/* Full width divider line */}
          <div className="h-[1px] w-full bg-white/10 mt-12 mb-6" />

          {/* Copyright information row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center select-none text-[11px] text-white/50 font-secondary">
            <span>{t.copyright}</span>
            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1.5">
              {t.legalLinks.map((label, idx) => (
                <span key={idx} className="flex items-center">
                  <a href="#accueil" className="hover:text-white transition-colors circular-target">
                    {label}
                  </a>
                  {idx < t.legalLinks.length - 1 && (
                    <span className="mx-4 text-white/25">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>

        </div>
      </footer>

      {/* ==================================================================== */}
      {/* VIDEO LIGHTBOX MODAL OVERLAY PORTAL (SPEC 4.5)                       */}
      {/* ==================================================================== */}
      {lightboxVideo && (
        <div
          className="fixed inset-0 bg-black/92 z-[3000] flex items-center justify-center p-4 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setLightboxVideo(null)}
        >
          <div
            className="relative w-full max-w-[960px] aspect-video bg-[#111013] rounded-lg shadow-2xl overflow-hidden animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button top-right */}
            <button
              onClick={() => setLightboxVideo(null)}
              className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/60 text-white border border-white/20 select-none cursor-pointer hover:bg-white hover:text-black transition-colors duration-200 circular-target"
              title="Close"
            >
              ×
            </button>

            {/* Lightbox responsive videoplayer */}
            <video
              src={lightboxVideo}
              autoPlay
              controls
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
