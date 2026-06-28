"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Optional delay in seconds
  yOffset?: number; // Optional initial Y offset in px
  threshold?: number;
}

export function ScrollReveal({ 
  children, 
  className = "", 
  delay = 0, 
  yOffset = 40,
  threshold = 0.1 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "0px 0px -50px 0px",
        threshold,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 scale-[0.98]"
      }`}
      style={{ 
        transitionDelay: `${delay}s`,
        transform: !isVisible ? `translateY(${yOffset}px) scale(0.98)` : 'translateY(0) scale(1)'
      }}
    >
      {children}
    </div>
  );
}