"use client";
import { useEffect } from "react";

export default function ScrollAnimations() {
  useEffect(() => {
    const section = document.getElementById("experience-section");
    if (!section) return;
    const body = document.body;

    const observer = new IntersectionObserver(
      ([entry]) => body.classList.toggle("theme-espresso", entry.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      body.classList.remove("theme-espresso");
    };
  }, []);

  return null;
}
