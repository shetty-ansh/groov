"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import groovTextImg from "../public/GROOV DISK.png";
import groovDiskImg from "../public/GROOV Text.png";

export default function LandingExperience() {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const triggeredRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerMenuTransition = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setIsTransitioning(true);

    timeoutRef.current = setTimeout(() => {
      router.push("/menu/drinks");
    }, 1500);
  }, [router]);

  useEffect(() => {
    router.prefetch("/menu/drinks");

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 8) {
        triggerMenuTransition();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - currentY > 24) {
        triggerMenuTransition();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        triggerMenuTransition();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [router, triggerMenuTransition]);

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center bg-black overflow-hidden">
      {/* Top subtle scroll prompt */}
      <button
        type="button"
        onClick={triggerMenuTransition}
        className={`absolute top-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[10px] font-extralight tracking-[0.2em] text-neutral-600 select-none transition-opacity duration-300 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        scroll to see the menu
      </button>

      {/* Rotating CD zooming into its center */}
      <div className="w-full max-w-[430px] px-2">
        <div
          className="relative aspect-square w-full will-change-transform"
          style={{
            transformOrigin: "50% 50%",
            transform: isTransitioning ? "scale(20)" : "scale(1)",
            transition: isTransitioning
              ? "transform 1500ms cubic-bezier(0.5, 0, 0.85, 1)"
              : "transform 400ms ease-out",
          }}
        >
          <Image
            src={groovDiskImg}
            alt="GROOV Rotating CD"
            priority
            className="h-full w-full animate-cd-spin object-contain select-none pointer-events-none"
          />
        </div>
      </div>

      {/* White background reveal as zoom enters the center of the CD */}
      <div
        className="pointer-events-none fixed inset-0 z-20 bg-white"
        style={{
          opacity: isTransitioning ? 1 : 0,
          transition: "opacity 550ms ease-in 900ms",
        }}
      />

      {/* GROOV HQ text image moving up into the navbar position */}
      <div
        className="pointer-events-none fixed left-1/2 z-30 will-change-transform"
        style={{
          top: isTransitioning ? "32px" : "50%",
          width: "min(82vw, 340px)",
          transform: isTransitioning
            ? "translate(-50%, -50%) scale(0.41)"
            : "translate(-50%, -50%) scale(1)",
          filter: isTransitioning
            ? "invert(1) drop-shadow(0 0 0 rgba(0,0,0,0))"
            : "invert(0) drop-shadow(0 2px 12px rgba(0,0,0,0.75))",
          transition: isTransitioning
            ? "top 1200ms cubic-bezier(0.22, 1, 0.36, 1), transform 1200ms cubic-bezier(0.22, 1, 0.36, 1), filter 550ms ease-in 900ms"
            : "top 400ms ease-out, transform 400ms ease-out, filter 300ms ease-out",
        }}
      >
        <Image
          src={groovTextImg}
          alt="GROOV HQ"
          priority
          className="h-auto w-full select-none"
        />
      </div>
    </main>
  );
}
