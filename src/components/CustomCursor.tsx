import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotWrapperRef = useRef<HTMLDivElement>(null);
  const ringWrapperRef = useRef<HTMLDivElement>(null);
  
  const [isHovered, setIsHovered] = useState(false);
  const [isCircularHover, setIsCircularHover] = useState(false);
  const [circularSize, setCircularSize] = useState(34);
  const [isClicked, setIsClicked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Detect touch device
    const touchCheck = () => {
      if (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      ) {
        setIsTouchDevice(true);
      }
    };
    touchCheck();

    if (isTouchDevice) return;

    // Coordinate storage
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    
    // Snapping references
    let activeCircularEl: HTMLElement | null = null;
    let snapTarget: DOMRect | null = null;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Ensure the cursor is inside the window content boundaries
      if (
        e.clientX <= 2 || 
        e.clientY <= 2 || 
        e.clientX >= window.innerWidth - 2 || 
        e.clientY >= window.innerHeight - 2
      ) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    const handleHoverCheck = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find clickable targets
      let clickableEl: HTMLElement | null = null;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer")
      ) {
        clickableEl = (target.closest("a") || target.closest("button") || target.closest(".cursor-pointer") || target) as HTMLElement;
      } else {
        // Fallback to computed pointer cursor
        try {
          const style = window.getComputedStyle(target);
          if (style.cursor === "pointer") {
            clickableEl = target;
          }
        } catch (err) {}
      }

      if (clickableEl) {
        setIsHovered(true);

        // Check if circular target (rounded interface elements)
        const circularEl = (clickableEl.closest(".circular-target") || clickableEl.closest(".rounded-full")) as HTMLElement;
        let isCir = !!circularEl;
        
        if (!isCir) {
          try {
            const style = window.getComputedStyle(clickableEl);
            if (style.borderRadius === "50%" || style.borderRadius.includes("50%")) {
              isCir = true;
            }
          } catch (err) {}
        }

        const resolvedCircularEl = circularEl || clickableEl;

        if (isCir && resolvedCircularEl) {
          setIsCircularHover(true);
          activeCircularEl = resolvedCircularEl;
          const rect = resolvedCircularEl.getBoundingClientRect();
          snapTarget = rect;
          // The ring shouldn't grow greater than the button height
          const size = Math.min(rect.width, rect.height);
          setCircularSize(size);
        } else {
          setIsCircularHover(false);
          activeCircularEl = null;
          snapTarget = null;
        }
      } else {
        setIsHovered(false);
        setIsCircularHover(false);
        activeCircularEl = null;
        snapTarget = null;
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        setIsVisible(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", handleHoverCheck);
    document.addEventListener("mousemove", handleHoverCheck);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseout", onMouseOut);

    // Easing loop for positions
    let animId: number;

    const tick = () => {
      // Dynamic live tracking for scrolling & layout changes when active snap
      if (activeCircularEl) {
        snapTarget = activeCircularEl.getBoundingClientRect();
      } else {
        snapTarget = null;
      }

      // Determine target coordinate
      let targetX = mouse.x;
      let targetY = mouse.y;

      if (snapTarget) {
        targetX = snapTarget.left + snapTarget.width / 2;
        targetY = snapTarget.top + snapTarget.height / 2;
      }

      // Instant positioning without any delay or lerp - completely lag-free
      ring.x = targetX;
      ring.y = targetY;

      // Both stay perfectly aligned and concentric
      dot.x = ring.x;
      dot.y = ring.y;

      if (ringWrapperRef.current) {
        ringWrapperRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      if (dotWrapperRef.current) {
        dotWrapperRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
      }

      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleHoverCheck);
      document.removeEventListener("mousemove", handleHoverCheck);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseout", onMouseOut);
      cancelAnimationFrame(animId);
    };
  }, [isTouchDevice, isVisible]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* 2.11.1 Inner Dot Wrapper */}
      <div
        ref={dotWrapperRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 150ms ease-out"
        }}
      >
        {/* Inner Solid Circle */}
        <div
          id="custom-cursor-dot"
          className={`rounded-full bg-brand-orange -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out will-change-transform w-2 h-2 opacity-100 ${
            isClicked ? "scale-[0.75]" : "scale-100"
          }`}
        />
      </div>

      {/* 2.11.2 Outer Ring Wrapper */}
      <div
        ref={ringWrapperRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 150ms ease-out"
        }}
      >
        {/* Outer Hollow Outline Ring */}
        <div
          id="custom-cursor-ring"
          className={`rounded-full border-brand-orange bg-transparent -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out will-change-transform ${
            isHovered && !isCircularHover ? "scale-[1.3]" : "scale-100"
          } ${
            isClicked ? "scale-[0.8]" : "scale-100"
          }`}
          style={{
            width: isCircularHover ? `${circularSize}px` : "34px",
            height: isCircularHover ? `${circularSize}px` : "34px",
            borderWidth: "1.5px",
            borderColor: isCircularHover ? "rgba(232, 118, 26, 1)" : "rgba(232, 118, 26, 0.45)",
          }}
        />
      </div>
    </>
  );
}
