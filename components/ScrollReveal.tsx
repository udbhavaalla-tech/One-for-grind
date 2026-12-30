"use client";

import { useEffect, useRef } from "react";

export default function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || element.getBoundingClientRect().top < window.innerHeight) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.removeAttribute("data-reveal");
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -5% 0px" });

    function show() {
      if (preference.matches) {
        element?.removeAttribute("data-reveal");
        observer.disconnect();
      }
    }

    element.setAttribute("data-reveal", "pending");
    observer.observe(element);
    preference.addEventListener("change", show);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", show);
      element.removeAttribute("data-reveal");
    };
  }, []);

  return <div ref={ref} className="scroll-reveal">{children}</div>;
}

