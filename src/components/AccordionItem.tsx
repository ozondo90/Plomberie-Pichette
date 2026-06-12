import { useRef, useEffect, useState } from "react";

interface AccordionItemProps {
  id: string;
  title: string;
  content: string;
  isOpen: boolean;
  onToggle: () => void;
  key?: string;
}

export default function AccordionItem({ id, title, content, isOpen, onToggle }: AccordionItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight("0px");
    }
  }, [isOpen]);

  return (
    <div
      className="w-full py-4 select-none transition-all duration-300"
    >
      {/* Header Block: flex layout */}
      <div className="w-full flex items-center justify-start flex-row">
        {/* Accordion Toggler Button (Component 2.15 & 2.16) */}
        <button
          onClick={onToggle}
          aria-expanded={isOpen ? "true" : "false"}
          aria-controls={`accordion-panel-${id}`}
          className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 focus:outline-none shrink-0 relative circular-target select-none ${
            isOpen ? "bg-brand-orange/15 dark:bg-white/10" : "hover:bg-black/5 dark:hover:bg-white/5"
          }`}
        >
          {/* Rotating Icon Elements */}
          <div
            className="relative w-4 h-4 flex items-center justify-center transition-transform duration-300"
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)"
            }}
          >
            {/* Horizontal Line (Minus) - always visible */}
            <span
              className="absolute w-3.5 h-[1.8px] bg-black dark:bg-white rounded"
              style={{ transform: "rotate(0deg)" }}
            />
            {/* Vertical Line (Plus Component) - rotates and vanishes/collapses on expanded state */}
            <span
              className="absolute w-[1.8px] h-3.5 bg-black dark:bg-white rounded transition-all duration-300 ease-out"
              style={{
                transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                opacity: isOpen ? 0 : 1
              }}
            />
          </div>
        </button>

        {/* Static Title Header - static text (clicking/hovering doesn't trigger toggle/pointer) */}
        <span className="font-primary text-base md:text-md font-bold text-black dark:text-zinc-100 ml-3 select-text select-all">
          {title}
        </span>
      </div>

      {/* Content Panel Body - indented by 44px to align with title text */}
      <div
        id={`accordion-panel-${id}`}
        style={{
          maxHeight: height,
          opacity: isOpen ? 1 : 0,
          transition: "max-height 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease"
        }}
        className="overflow-hidden"
      >
        <div ref={contentRef} className="pl-11 pr-2 pt-2 pb-4">
          <p className="font-secondary text-sm md:text-[14.5px] leading-relaxed text-[#555555] dark:text-zinc-400">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}
