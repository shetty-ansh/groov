"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ScrollToMenu() {
  const router = useRouter();
  const navigatedRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    router.prefetch("/menu");

    const goToMenu = () => {
      if (navigatedRef.current) return;
      navigatedRef.current = true;
      router.push("/menu");
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 10) {
        goToMenu();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - currentY > 30) {
        goToMenu();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        goToMenu();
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
    };
  }, [router]);

  return null;
}
