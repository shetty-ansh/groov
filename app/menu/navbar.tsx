"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import groovTextImg from "../../public/GROOV DISK.png";

const navLinks = [
  { label: "DRINKS", href: "/menu/drinks" },
  { label: "RESERVE", href: "/menu/reserves" },
  { label: "FOOD", href: "/menu/food" },
];

export default function MenuNavbar() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-transparent">
      <header className="flex h-14 w-full items-center justify-center bg-transparent px-4">
        <Link href="/menu/drinks" aria-label="GROOV HQ">
          <Image
            src={groovTextImg}
            alt="GROOV HQ"
            priority
            className="h-auto w-[140px] invert select-none pointer-events-none"
          />
        </Link>
      </header>

      <nav className="font-display mx-auto flex w-full max-w-[430px] items-center justify-between bg-transparent px-4 pt-0 pb-4 text-[clamp(0.85rem,3.8vw,1.1rem)] font-bold tracking-[0.08em] whitespace-nowrap text-black">
        {navLinks.map((item, idx) => {
          const isActive = pathname === item.href;
          return (
            <div key={item.href} className="contents">
              {idx > 0 && (
                <span className="text-neutral-500 font-normal select-none">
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
