import Image from "next/image";
import MenuNavbar from "../navbar";

const reserveMenuImages = [
  "/GROOV_BIPTYA.gif",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_02_childhood-clarified.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_03_bubblegum-babe.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_04_strawberry-cheesecake.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_05_golden-theory.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_06_raw-mango-riot.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_07_ruby-ritual.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_08_sakura-theory.svg",
];

export default function MenuReservesPage() {
  return (
    <main
      className="flex min-h-dvh w-full flex-col items-center overflow-x-hidden text-black"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px), linear-gradient(125deg, #b5b5b5 0%, #ebebeb 30%, #9a9a9a 55%, #e2e2e2 82%, #adadad 100%)",
      }}
    >
      <MenuNavbar />

      <section className="flex w-full max-w-[430px] flex-col gap-0 px-0 pt-24 pb-0">
        {reserveMenuImages.map((src, index) =>
          index === 0 ? (
            <div key={src} className="relative h-[calc(100dvh-6rem)] w-full">
              <Image
                src={src}
                alt={`GROOV HQ Reserve Menu ${index + 1}`}
                width={1933}
                height={2576}
                priority
                unoptimized
                className="block h-full w-full object-cover object-[70%_50%] select-none pointer-events-none"
              />
              <p
                className="font-display pointer-events-none absolute inset-x-0 bottom-9 z-10 w-full px-2 text-center text-[clamp(0.65rem,2.85vw,0.8rem)] font-semibold tracking-[0.06em] whitespace-nowrap uppercase text-white select-none"
                style={{
                  textShadow:
                    "0 2px 6px rgba(0,0,0,0.95), 0 0 14px rgba(0,0,0,0.8)",
                }}
              >
                Our Selectively Curated Stars
              </p>
            </div>
          ) : (
            <Image
              key={src}
              src={src}
              alt={`GROOV HQ Reserve Menu ${index + 1}`}
              width={1933}
              height={2576}
              unoptimized
              className="block h-auto w-full select-none pointer-events-none"
            />
          )
        )}
      </section>
    </main>
  );
}
