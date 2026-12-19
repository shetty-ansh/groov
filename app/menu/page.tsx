import Image from "next/image";
import groovTextImg from "../../public/GROOV DISK.png";
import groovBiscoffImg from "../../public/GROOV_LOTUS_BISCOFF.png";
import groovMatchaHeroImg from "../../public/GROOV_MATCHA_HERO.png";
import groovColdBrewImg from "../../public/GROOV_COLD_BREW.png";

const icedBrewItems = [
  {
    name: "Iced Americano",
    description: "Rich espresso with chilled water and ice.",
    price: "₹195",
  },
  {
    name: "Iced Mocha",
    description: "Espresso, creamy milk and rich chocolate.",
    price: "₹295",
  },
  {
    name: "Cold Coffee",
    description: "Espresso, creamy milk and creamy goodness.",
    price: "₹285",
  },
  {
    name: "Iced Latte",
    description: "Classic espresso with chilled milk.",
    price: "₹265",
  },
  {
    name: "Popcorn Frappee",
    description: "Creamy frappe with sweet popcorn flavour.",
    price: "₹295",
  },
  {
    name: "Biscoff Iced Lattee",
    description: "Iced latte with rich, caramelised Biscoff.",
    price: "₹335",
  },
  {
    name: "Vietnamese Iced Lattee",
    description:
      "Bold brewed coffee with condensed milk over ice, smooth and caramel-sweet.",
    price: "₹295",
  },
];

const hotCupsItems = [
  {
    name: "Americano",
    description: "Rich espresso with hot water.",
    price: "₹185",
  },
  {
    name: "Cappuccino",
    description: "Espresso with steamed milk and milk foam.",
    price: "₹235",
  },
  {
    name: "Espresso Shot",
    description: "A concentrated shot of freshly brewed coffee.",
    price: "₹135",
  },
  {
    name: "Latte",
    description: "Espresso blended with steamed milk.",
    price: "₹235",
  },
  {
    name: "Mocha",
    description: "Espresso, steamed milk and rich chocolate.",
    price: "₹285",
  },
];

const matchaFlavours = [
  {
    name: "House Matcha",
    description: "ceremonial matcha, sugar syrup, milk, ice",
    price: "₹305",
  },
  {
    name: "Vanilla Matcha",
    description: "ceremonial matcha, vanilla syrup, milk, ice",
    price: "₹305",
  },
  {
    name: "Strawberry Matcha",
    description: "ceremonial matcha, strawberry purée, milk, ice",
    price: "₹335",
  },
  {
    name: "Mango Matcha",
    description: "ceremonial matcha, mango purée, milk, ice",
    price: "₹335",
  },
  {
    name: "Coconut Cloud Matcha",
    description: "ceremonial matcha cloud, sweet coconut water, ice",
    price: "₹335",
  },
  {
    name: "Mint Matcha",
    description: "ceremonial matcha, mint syrup, milk, ice",
    price: "₹305",
  },
];

const coldBrewItems = [
  {
    name: "House Cold brew",
    description: "Smooth, cold brew over ice.",
    price: "₹235",
  },
  {
    name: "Yuzu Cold Brew Tonic",
    description: "Cold brew with tonic and a citrus kick.",
    price: "₹295",
  },
  {
    name: "Mont Blanc",
    description:
      "Cold brew topped with velvety house foam and a hint of fresh orange zest",
    price: "₹295",
  },
  {
    name: "Fridge Cigarette",
    description:
      "A fizzy blend of Diet Coke, bold cold brew and fresh lime juice",
    price: "₹285",
  },
  {
    name: "Passionfruit Cold Brew Tonic",
    description:
      "Bold cold brew coffee, sparkling tonic water, and tangy passion fruit.",
    price: "₹285",
  },
];

const reserveMenuImages = [
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_01_cover.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_02_childhood-clarified.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_03_bubblegum-babe.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_04_strawberry-cheesecake.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_05_golden-theory.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_06_raw-mango-riot.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_07_ruby-ritual.svg",
  "/GROOV_HQ_Reserve_Menu/GROOV_HQ_Reserve_Menu_08_sakura-theory.svg",
];

const paperTextureStyle = {
  backgroundColor: "#E8DFCF",
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0.25'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)' opacity='0.18'/%3E%3C/svg%3E"), linear-gradient(160deg, #EDE5D5 0%, #DFD4C0 55%, #EAE1D0 100%)`,
};

function Paperclip() {
  return (
    <svg
      viewBox="0 0 80 28"
      fill="none"
      className="h-5 w-14 shrink-0 -ml-6 -rotate-[10deg] drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]"
      aria-hidden="true"
    >
      <path
        d="M2 19 H58 A10 10 0 0 0 58 5 H18 A5 5 0 0 0 18 13 H52"
        stroke="#4A4A4A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M2 18.2 H58 A10 10 0 0 0 58 4.2 H18"
        stroke="#A3A3A3"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MenuPage() {
  return (
    <main
      className="flex min-h-dvh w-full flex-col items-center overflow-x-hidden text-black"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px), linear-gradient(125deg, #b5b5b5 0%, #ebebeb 30%, #9a9a9a 55%, #e2e2e2 82%, #adadad 100%)",
      }}
    >
      <header className="flex h-14 w-full items-center justify-center bg-transparent px-4">
        <Image
          src={groovTextImg}
          alt="GROOV HQ"
          priority
          className="h-auto w-[140px] invert select-none pointer-events-none"
        />
      </header>

      <nav className="font-display flex w-full max-w-[430px] items-center justify-center gap-2 bg-transparent px-2 pt-0 pb-4 text-[11px] font-bold tracking-[0.08em] whitespace-nowrap text-black sm:gap-3 sm:text-sm">
        <a href="#drinks" className="transition-opacity hover:opacity-60">
          DRINKS
        </a>
        <span className="text-neutral-500 font-normal select-none">|</span>
        <a href="#reserve" className="transition-opacity hover:opacity-60">
          RESERVE
        </a>
        <span className="text-neutral-500 font-normal select-none">|</span>
        <a href="#food" className="transition-opacity hover:opacity-60">
          FOOD
        </a>
      </nav>

      {/* Section 1: DRINKS (GROOV Special) */}
      <section
        id="drinks"
        className="w-full max-w-[430px] px-3 pt-2 pb-0"
      >
        <div className="flex flex-col items-center">
          <div className="relative flex w-full flex-col items-center pt-2">
            <h2
              className="font-block w-full text-center text-[clamp(3.6rem,34vw,6.75rem)] leading-[0.82] tracking-[-0.02em] text-[#462112] select-none pointer-events-none"
              style={{
                textShadow: "3px 3px 0px #A65A26",
              }}
            >
              COFFEE
            </h2>

            <div className="relative z-10 -mt-8 w-[60%] -translate-x-6">
              <Image
                src={groovBiscoffImg}
                alt="Biscoff Iced Lattee"
                priority
                className="h-auto w-full object-contain select-none pointer-events-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
              />
            </div>

            <div className="absolute right-1 bottom-4 z-20 flex flex-col items-start gap-1.5">
              <div className="text-[12px] font-semibold leading-[1.15] tracking-wide text-white">
                <p>BISCOFF</p>
                <p>ICED</p>
                <p>LATTEE</p>
              </div>

              <div className="rounded-full bg-[#A65A26] px-2.5 py-1.5 shadow-sm">
                <div className="rounded-full bg-[#4B210F] px-3.5 py-0.5 text-[11px] font-medium tracking-wide text-[#E8C5A5]">
                  ₹335
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 px-1 text-center text-[10.5px] leading-[1.45] text-[#2B170E]">
            A Biscoff Iced Lattee blends smooth espresso and chilled milk with
            rich, caramelised Lotus Biscoff spread. Topped with whipped cream,
            crushed Biscoff crumble, and a signature Lotus biscuit, it&apos;s
            creamy, spiced, and indulgently sweet.
          </p>
        </div>

        {/* ICED BREWS Card */}
        <div
          className="font-menu mt-8 rounded-sm px-5 py-6 text-[#4B2C1B] shadow-[0_6px_20px_rgba(0,0,0,0.14)]"
          style={paperTextureStyle}
        >
          <div className="mb-4 flex items-center gap-0.5">
            <Paperclip />
            <h3 className="font-display whitespace-nowrap text-l font-bold tracking-[0.06em] text-[#4B2C1B] drop-shadow-[0_1px_2px_rgba(75,44,27,0.28)] sm:text-2xl">
              ICED COFFEES
            </h3>
          </div>

          <div className="flex flex-col gap-3.5">
            {icedBrewItems.map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[17px] font-semibold leading-tight">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug text-[#4B2C1B]/90">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-[15px] font-semibold tabular-nums">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* HOT CUPS Card */}
        <div
          className="font-menu mt-6 rounded-sm px-5 py-6 text-[#4B2C1B] shadow-[0_6px_20px_rgba(0,0,0,0.14)]"
          style={paperTextureStyle}
        >
          <div className="mb-4 flex items-center gap-0.5">
            <Paperclip />
            <h3 className="font-display whitespace-nowrap text-xl font-bold tracking-[0.06em] text-[#4B2C1B] drop-shadow-[0_1px_2px_rgba(75,44,27,0.28)] sm:text-2xl">
              HOT CUPS
            </h3>
          </div>

          <div className="flex flex-col gap-3.5">
            {hotCupsItems.map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[17px] font-semibold leading-tight">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug text-[#4B2C1B]/90">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-[15px] font-semibold tabular-nums">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* MATCHA Hero */}
        <div className="mt-12 flex flex-col items-center">
          <div className="relative flex w-full flex-col items-center pt-2">
            {/* Giant MATCHA background text */}
            <h2
              className="font-block w-full text-center text-[clamp(3.6rem,30vw,6.75rem)] leading-[0.82] tracking-[-0.02em] text-[#434E24] select-none pointer-events-none"
              style={{
                filter: "drop-shadow(0 0 8px rgba(163, 200, 72, 0.55))",
              }}
            >
              MATCHA
            </h2>

            {/* Matcha glass overlapping MATCHA (on right) */}
            <div className="relative z-10 -mt-16 w-[68%] translate-x-6">
              <Image
                src={groovMatchaHeroImg}
                alt="Mint Matcha"
                className="h-auto w-full object-contain select-none pointer-events-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
              />
            </div>

            <div className="absolute left-1 bottom-4 z-20 flex flex-col items-start gap-1.5">
              <div className="text-[12px] font-semibold leading-[1.15] tracking-wide text-[#2A3314]">
                <p>MINT</p>
                <p>MATCHA</p>
              </div>

              <div className="rounded-full bg-[#434E24] px-2.5 py-1.5 shadow-sm">
                <div className="rounded-full bg-[#232A10] px-3.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#E4F0C2]">
                  ₹305
                </div>
              </div>
            </div>
          </div>

          <p className="mt-2 px-1 text-center text-[10.5px] italic leading-[1.45] text-[#2B2B2B]">
            A cool, refreshing matcha for warm days. Smooth whisked matcha is
            poured over ice and creamy milk lightly sweetened with mint, so the
            earthy depth of the green tea meets a crisp, clean finish. Topped
            with a fresh mint sprig, it&apos;s light, energising, and easy to
            sip.
          </p>
        </div>

        {/* Matcha Flavours Stamp Card */}
        <div
          className="-mx-3 mt-8 px-4 py-8 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
          style={{
            background:
              "radial-gradient(circle at 20% 25%, #A4B963 0%, #7C9243 45%, #55682B 100%)",
          }}
        >
          <div
            className="relative px-6 py-12 text-[#2E2D29]"
            style={{
              backgroundColor: "#D6D6D6",
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px), repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px), linear-gradient(135deg, #CFCFCF 0%, #ECECEC 40%, #BDBDBD 75%, #E3E3E3 100%)",
              backgroundSize: "52px 52px, 52px 52px, 100% 100%, 100% 100%",
              maskImage:
                "radial-gradient(circle at 8px 0, transparent 5px, black 5.5px), radial-gradient(circle at 8px 100%, transparent 5px, black 5.5px), radial-gradient(circle at 0 8px, transparent 5px, black 5.5px), radial-gradient(circle at 100% 8px, transparent 5px, black 5.5px)",
              maskSize: "16px 100%, 16px 100%, 100% 16px, 100% 16px",
              maskComposite: "intersect",
              WebkitMaskImage:
                "radial-gradient(circle at 8px 0, transparent 5px, black 5.5px), radial-gradient(circle at 8px 100%, transparent 5px, black 5.5px), radial-gradient(circle at 0 8px, transparent 5px, black 5.5px), radial-gradient(circle at 100% 8px, transparent 5px, black 5.5px)",
              WebkitMaskSize: "16px 100%, 16px 100%, 100% 16px, 100% 16px",
              WebkitMaskComposite: "source-in",
            }}
          >
            <h3 className="mb-7 text-3xl font-extrabold tracking-tight text-[#33322E] drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
              Other Flavours
            </h3>

            <div className="flex flex-col gap-6">
              {matchaFlavours.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[16px] font-semibold leading-tight text-[#2E2D29]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[10.5px] font-medium italic leading-snug text-[#3E3D39]">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[13px] font-semibold tabular-nums text-[#33322E]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLD BREW Hero */}
        <div
          className="-mx-3 mt-0 px-4 py-7 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
          style={{
            backgroundColor: "#E2A610",
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='sandpaper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.78  0 0 0 0 0.24  0 0 0 0 0  0.9 0 0 0 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23sandpaper)' opacity='0.32'/%3E%3C/svg%3E"), linear-gradient(145deg, #F0BA24 0%, #D99708 55%, #E7AE18 100%)`,
          }}
        >
          {/* Giant COLD with overlapping smaller BREWS */}
          <div className="relative flex flex-col items-center">
            <h2
              className="font-block w-full origin-center scale-x-110 text-center text-[clamp(6rem,42vw,11rem)] leading-[0.78] tracking-[0.03em] text-[#D85A00] select-none pointer-events-none"
              style={{
                textShadow: "2px 3px 0px rgba(135, 48, 0, 0.35)",
              }}
            >
              COLD
            </h2>

            <h3
              className="font-block relative z-10 -mt-6 origin-center scale-x-105 text-center text-[clamp(2.5rem,14vw,3.75rem)] leading-[0.84] tracking-[0.06em] text-[#F4ECC7] select-none pointer-events-none"
              style={{
                textShadow: "2px 2px 0px rgba(135, 48, 0, 0.35)",
              }}
            >
              BREWS
            </h3>
          </div>

          <div className="mt-3 flex items-center gap-3">
            {/* Left: Cold Brew glass + Star ₹285 */}
            <div className="relative w-[60%] shrink-0 pt-0 pb-1">
              <div className="relative z-10">
                <Image
                  src={groovColdBrewImg}
                  alt="Passion Fruit Cold Brew Tonic"
                  className="h-auto w-full scale-105 object-contain select-none pointer-events-none drop-shadow-[0_4px_12px_#EFE6C5]"
                />
              </div>

              {/* 5-pointed yellow star price badge */}
              <div className="pointer-events-none absolute -right-2 bottom-5 z-20 flex items-center justify-center rotate-12">
                <svg
                  viewBox="0 0 100 100"
                  className="h-16 w-16 drop-shadow-[0_3px_5px_rgba(0,0,0,0.25)]"
                  aria-hidden="true"
                >
                  <polygon
                    points="50,2 63,35 98,35 70,57 80,92 50,71 20,92 30,57 2,35 37,35"
                    fill="#EAD55B"
                  />
                </svg>
                <span className="font-menu absolute text-[11px] font-semibold text-[#222222] -rotate-12">
                  ₹285
                </span>
              </div>
            </div>

            {/* Right: Drink Name + Description */}
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="font-menu text-[11.5px] font-bold uppercase tracking-wide text-[#4A1C07] sm:text-xs">
                Passionfruit Cold Brew Tonic
              </p>

              <p className="font-menu mt-1.5 text-[10px] leading-[1.4] text-white/95 sm:text-[11px]">
                A refreshing blend of bold cold brew coffee, sparkling tonic
                water, and tangy passion fruit. Fruity, bubbly, and perfectly
                balanced with a bittersweet coffee finish. Every sip delivers a
                refreshing balance of sweetness and zing.
              </p>
            </div>
          </div>
        </div>

        {/* COLD BREW Menu Card */}
        <div
          className="relative -mx-3 mt-0 overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
          style={{
            backgroundColor: "#D6D6D6",
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px), repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px), linear-gradient(135deg, #CFCFCF 0%, #ECECEC 40%, #BDBDBD 75%, #E3E3E3 100%)",
            backgroundSize: "52px 52px, 52px 52px, 100% 100%, 100% 100%",
          }}
        >
          {/* Left wavy disco-mosaic accent */}
          <svg
            viewBox="0 0 110 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 h-full w-[22%]"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="discoMosaic"
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <rect width="16" height="16" fill="#18181b" />
                <rect x="1" y="1" width="6" height="6" fill="#e4e4e7" />
                <rect x="9" y="1" width="6" height="6" fill="#52525b" />
                <rect x="1" y="9" width="6" height="6" fill="#71717a" />
                <rect x="9" y="9" width="6" height="6" fill="#fafafa" />
              </pattern>
            </defs>
            <path
              d="M0 0 L95 0 C72 65, 30 130, 38 190 C44 235, 92 250, 105 320 L0 320 Z"
              fill="url(#discoMosaic)"
              stroke="#09090b"
              strokeWidth="4"
            />
          </svg>

          <div className="relative z-10 py-12 pr-4 pl-[25%]">
            <h3 className="font-display mb-7 text-center text-lg font-bold tracking-wide text-[#2A2A2A]">
              COLD BREWS
            </h3>

            <div className="flex flex-col gap-6">
              {coldBrewItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[15px] font-semibold leading-tight text-[#222222]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-[10px] font-medium italic leading-snug text-[#333333]">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[13px] font-semibold tabular-nums text-[#222222]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: RESERVE */}
      <section
        id="reserve"
        className="flex w-full max-w-[430px] flex-col gap-0 p-0"
      >
        {reserveMenuImages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`GROOV HQ Reserve Menu ${index + 1}`}
            width={1933}
            height={2576}
            unoptimized
            className="block h-auto w-full select-none pointer-events-none"
          />
        ))}
      </section>

      {/* Section 3: FOOD */}
      <section
        id="food"
        className="flex min-h-[60dvh] w-full max-w-[430px] flex-col items-center justify-center border-t border-black/10 px-4 py-16"
      >
        <h2 className="font-display text-lg font-bold tracking-[0.18em] text-[#3B1A0D]">
          FOOD
        </h2>
      </section>
    </main>
  );
}
