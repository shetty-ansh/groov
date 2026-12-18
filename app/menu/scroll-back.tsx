"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ScrollBack() {
  const router = useRouter();
  const navigatedRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    router.prefetch("/");

    const goBackHome = () => {
      if (navigatedRef.current) return;
      navigatedRef.current = true;
      router.push("/");
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.scrollY <= 0 && e.deltaY < -8) {
        goBackHome();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (window.scrollY <= 0 && currentY - touchStartYRef.current > 24) {
        goBackHome();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        goBackHome();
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
