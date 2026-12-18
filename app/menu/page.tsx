import Image from "next/image";
import Link from "next/link";
import groovTextImg from "../../public/GROOV DISK.png";
import ScrollBack from "./scroll-back";

export default function MenuPage() {
  return (
    <main className="flex min-h-dvh w-full flex-col bg-white text-black">
      <ScrollBack />

      <header className="flex h-16 w-full items-center justify-center px-4">
        <Image
          src={groovTextImg}
          alt="GROOV HQ"
          priority
          className="h-auto w-[140px] invert select-none pointer-events-none"
        />
      </header>

      <nav className="font-display flex flex-col items-center gap-3 pt-4 text-base font-bold tracking-[0.16em] text-black sm:text-lg">
        <div className="flex items-center gap-4">
          <Link href="/drinks" className="transition-opacity hover:opacity-60">
            DRINKS
          </Link>
          <span className="text-neutral-400 font-normal select-none">|</span>
          <Link href="/food" className="transition-opacity hover:opacity-60">
            FOOD
          </Link>
        </div>
        <Link href="/reserve" className="transition-opacity hover:opacity-60">
          RESERVE
        </Link>
      </nav>

      <div className="flex flex-1 items-center justify-center">
        <h1 className="font-display text-lg font-semibold tracking-[0.18em]">
          MENU
        </h1>
      </div>
    </main>
  );
}
