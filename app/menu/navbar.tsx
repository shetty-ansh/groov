"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import groovTextImg from "../../public/GROOV DISK.png";

const navLinks = [
  { label: "DRINKS", href: "/menu/drinks" },
  { label: "RESERVE", href: "/menu/reserves" },
  { label: "FOOD", href: "/menu/food" },
];

export default function MenuNavbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 10);

      if (pathname === "/menu/reserves") {
        const threshold = Math.max(0, window.innerHeight - 96);
        setIsPastHero(window.scrollY >= threshold);
      } else {
        setIsPastHero(false);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [pathname]);

  const isWhite = pathname === "/menu/reserves" && isPastHero;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 -bottom-3 -z-10 transition-opacity duration-200 ${
          !isScrolled
            ? "opacity-0"
            : isWhite
              ? "bg-black/12 backdrop-blur-sm opacity-100"
              : "bg-white/15 backdrop-blur-sm opacity-100"
        }`}
        style={{
          maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 55%, transparent 100%)",
        }}
      />
      <header
        className={`flex w-full items-center justify-center overflow-hidden bg-transparent px-4 transition-all duration-200 ${
          isScrolled ? "h-0 opacity-0" : "h-14 opacity-100"
        }`}
      >
        <Link href="/menu/drinks" aria-label="GROOV HQ">
          <Image
            src={groovTextImg}
            alt="GROOV HQ"
            priority
            className={`h-auto w-[140px] select-none pointer-events-none transition-[filter] duration-200 ${
              isWhite ? "" : "invert"
            }`}
          />
        </Link>
      </header>

      <nav
        className={`font-display mx-auto flex w-full max-w-[430px] items-center justify-between bg-transparent px-4 pb-3 text-[clamp(0.85rem,3.8vw,1.1rem)] font-bold tracking-[0.08em] whitespace-nowrap transition-all duration-200 ${
          isScrolled ? "pt-3" : "pt-0 pb-4"
        } ${isWhite ? "text-white" : "text-black"}`}
      >
        {navLinks.map((item, idx) => {
          const isActive = pathname === item.href;
          return (
            <div key={item.href} className="contents">
              {idx > 0 && (
                <span
                  className={`font-normal select-none transition-colors duration-200 ${
                    isWhite ? "text-white/60" : "text-neutral-500"
                  }`}
                >
                  |
                </span>
              )}
              <Link
                href={item.href}
                className={`transition-opacity hover:opacity-60 ${
                  isActive ? "underline underline-offset-4" : ""
                }`}
              >
                {item.label}
              </Link>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
