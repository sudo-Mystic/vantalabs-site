"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (path: string) => {
    return pathname === path ? "text-primary" : "text-secondary hover:text-primary";
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 bg-surface/60 backdrop-blur-[24px] border border-outline-variant/30 rounded-full shadow-[0px_8px_32px_rgba(0,0,0,0.08)]">
      <div className="flex justify-between items-center px-8 py-3 w-full">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-primary font-headline italic">
          VantaLabs
        </Link>
        <div className="hidden md:flex items-center space-x-8">
          <Link className={`${isActive("/")} text-sm font-medium transition-colors duration-200`} href="/">Home</Link>
          <Link className={`${isActive("/about")} text-sm font-medium transition-colors duration-200`} href="/about">About Us</Link>
          <Link className={`${isActive("/services")} text-sm font-medium transition-colors duration-200`} href="/services">Services</Link>
          <Link className={`${isActive("/work")} text-sm font-medium transition-colors duration-200`} href="/work">Work</Link>
        </div>
        <div className="flex items-center space-x-4">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-primary hover:text-secondary transition-colors"
              aria-label="Toggle Dark Mode"
            >
              <span className="material-symbols-outlined text-xl translate-y-0.5">
                {theme === "dark" ? "light_mode" : "dark_mode"}
              </span>
            </button>
          )}
          <Link href="/contact" className="inline-block bg-primary text-on-primary px-5 py-2 rounded-full text-xs font-medium tracking-tight hover:scale-105 active:scale-95 transition-transform duration-200">
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
