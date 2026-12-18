import Image from "next/image";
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

      <div className="flex flex-1 items-center justify-center">
        <h1 className="text-base font-normal tracking-normal">MENU</h1>
      </div>
    </main>
  );
}
