import { useState, useRef, MouseEvent } from "react";
import { NewsCardData } from "../types";

interface NewsCardProps {
  card: NewsCardData;
  currentLang: "fr" | "en";
  key?: string;
}

export default function NewsCard({ card, currentLang }: NewsCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // States for 3D tilt and mouse positions
  const [tiltStyle, setTiltStyle] = useState({});
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    // Bounds of the card
    const rect = cardRef.current.getBoundingClientRect();
    
    // Position of hover cursor inside the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Deltas between -1 and +1
    const cardCenterX = rect.width / 2;
    const cardCenterY = rect.height / 2;
    const deltaX = (e.clientX - (rect.left + cardCenterX)) / cardCenterX;
    const deltaY = (e.clientY - (rect.top + cardCenterY)) / cardCenterY;

    // Apply rotation (max 12 deg)
    const rotateY = deltaX * 12;
    // inverse X rotation because pulling mouse down pulls lower half forward
    const rotateX = -deltaY * 12;

    setTiltStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      transition: "transform 120ms ease-out"
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smooth reset back to flat
    setTiltStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)",
      transition: "transform 500ms ease-out"
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden rounded-lg w-full cursor-none select-none transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.08)] bg-black"
      style={{
        ...tiltStyle,
        height: "320px",
        transformStyle: "preserve-3d"
      }}
    >
      {/* Background Image: scales up on hover */}
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out bg-cover bg-center"
        style={{
          backgroundImage: `url(${card.image})`,
          transform: isHovered ? "scale(1.04)" : "scale(1)"
        }}
      />

      {/* Dark Gradient Overlay (bottom-up) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

      {/* Hover Glassmorphism overlay */}
      <div
        className={`absolute inset-0 bg-white/[0.05] backdrop-blur-[2px] transition-opacity duration-350 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* REVEALING AUTHOR BADGE (Top-Left) */}
      <div
        className="absolute top-5 left-5 flex items-center gap-2 z-20 pointer-events-none select-none transition-all duration-300 ease-out"
        style={{
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? "translateY(0)" : "translateY(-8px)"
        }}
      >
        {/* Profile Avatar */}
        <img
          src={card.authorAvatar}
          alt={card.authorName}
          referrerPolicy="no-referrer"
          className="w-9 h-9 rounded-full object-cover border border-white/40"
        />
        {/* Author stack */}
        <div className="flex flex-col items-start leading-[1.2] text-left">
          <span className="text-[11px] font-normal text-white/80">
            {currentLang === "fr" ? "Publié par" : "Published by"}
          </span>
          <span className="text-xs font-bold text-white">
            {card.authorName}
          </span>
        </div>
      </div>

      {/* CUSTOM CIRCULAR MOUSE FOLLOWER (Thor/Lightning) */}
      <div
        className={`absolute pointer-events-none z-30 transition-opacity duration-200 flex items-center justify-center rounded-full border border-white/40 bg-white/15 backdrop-blur-[6px] select-none`}
        style={{
          width: "64px",
          height: "64px",
          left: `${mousePos.x - 32}px`,
          top: `${mousePos.y - 32}px`,
          opacity: isHovered ? 1 : 0
        }}
      >
        <span className="text-white text-base font-semibold tracking-tighter flex items-center gap-0.5 select-none text-center">
          <span className="text-sm">↗</span>
        </span>
      </div>

      {/* Overlaid Bottom Content Stack */}
      <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col items-start text-left z-10 pointer-events-none">
        
        {/* Meta Row */}
        <div className="flex items-center text-white/75 font-secondary text-[11px] gap-1.5 mb-1.5">
          <span>{card.date}</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-orange" />
          <span>{card.readTime}</span>
        </div>

        {/* Title Heading: 2 lines clamp */}
        <h3
          className="font-primary text-base md:text-[17px] font-bold text-white mb-2 leading-snug"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}
        >
          {card.title}
        </h3>

        {/* Rounded rectangle Category Pill */}
        <div className="px-3 py-1 rounded-[5px] bg-black/40 border border-white/20 text-white font-secondary text-[10.5px] font-medium leading-none">
          {card.category}
        </div>
      </div>
    </div>
  );
}
