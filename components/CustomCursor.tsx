"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      rafId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("mousemove", onMouseMove);

    const addHover = () => {
      ring.classList.add("hovering-project");
      dot.style.opacity = "0";
    };
    const removeHover = () => {
      ring.classList.remove("hovering-project");
      dot.style.opacity = "1";
    };

    const projectEls = document.querySelectorAll("[data-cursor='project']");
    const linkEls = document.querySelectorAll("a, button, [data-cursor='link']");

    projectEls.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    const addLinkHover = () => {
      ring.style.transform = "translate(-50%,-50%) scale(1.5)";
    };
    const removeLinkHover = () => {
      ring.style.transform = "translate(-50%,-50%) scale(1)";
    };

    linkEls.forEach((el) => {
      el.addEventListener("mouseenter", addLinkHover);
      el.addEventListener("mouseleave", removeLinkHover);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
