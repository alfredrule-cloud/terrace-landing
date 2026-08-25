"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight custom cursor: a small dot that tracks the pointer exactly,
 * and a trailing ring that eases toward it. Ring expands on hover of any
 * element tagged [data-cursor="hover"] (buttons, links, cards).
 * Disabled on coarse-pointer (touch) devices via CSS in globals.css.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId: number;

    function onMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot!.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    }

    function loop() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring!.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
      rafId = requestAnimationFrame(loop);
    }

    function onEnterHoverable(e: Event) {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor="hover"]')) {
        ring!.style.width = "64px";
        ring!.style.height = "64px";
        ring!.style.opacity = "0.6";
      }
    }

    function onLeaveHoverable(e: Event) {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor="hover"]')) {
        ring!.style.width = "36px";
        ring!.style.height = "36px";
        ring!.style.opacity = "1";
      }
    }

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnterHoverable);
    document.addEventListener("mouseout", onLeaveHoverable);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnterHoverable);
      document.removeEventListener("mouseout", onLeaveHoverable);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring hidden md:block" aria-hidden="true" />
    </>
  );
}
