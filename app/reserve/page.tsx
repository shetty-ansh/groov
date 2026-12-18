import Image from "next/image";
import Link from "next/link";
import groovTextImg from "../../public/GROOV DISK.png";

export default function ReservePage() {
  return (
    <main className="flex min-h-dvh w-full flex-col bg-white text-black">
      <header className="flex h-16 w-full items-center justify-center px-4">
        <Link href="/menu">
          <Image
            src={groovTextImg}
            alt="GROOV HQ"
            priority
            className="h-auto w-[140px] invert select-none"
          />
        </Link>
      </header>

      <div className="flex flex-1 items-center justify-center">
        <h1 className="font-display text-lg font-semibold tracking-[0.18em]">
          RESERVE
        </h1>
      </div>
    </main>
  );
}
