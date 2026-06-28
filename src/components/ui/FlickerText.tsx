"use client";

import React, { useEffect, useState } from "react";

interface FlickerTextProps {
  text: string;
  className?: string;
  containerClassName?: string;
}

export function FlickerText({ text, className = "", containerClassName = "" }: FlickerTextProps) {
  return (
    <span className={`inline-block ${containerClassName}`}>
      {text.split("").map((char, index) => {
        if (char === " ") {
          return <span key={index} className="inline-block w-[0.25em]">&nbsp;</span>;
        }
        return (
          <FlickerChar key={index} char={char} className={className} delay={index * 0.08} />
        );
      })}
    </span>
  );
}

function FlickerChar({ char, className, delay }: { char: string; className: string; delay: number }) {
  const [isClient, setIsClient] = useState(false);
  const [flickerDelay, setFlickerDelay] = useState(0);

  useEffect(() => {
    setIsClient(true);
    setFlickerDelay(delay + Math.random() * 0.8); // Randomize slight extra delay
  }, [delay]);

  if (!isClient) {
    return <span className={`opacity-0 ${className}`}>{char}</span>;
  }

  return (
    <span
      className={`inline-block opacity-0 tubelight-flicker ${className}`}
      style={{
        animationDuration: `${1.5 + Math.random() * 1.5}s`,
        animationDelay: `${flickerDelay}s`,
      }}
    >
      {char}
    </span>
  );
}