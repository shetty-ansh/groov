import Image from "next/image";
import classicSaltedImg from "../../../public/GROOV_CLASSIC_SALTED.png";
import periPeriImg from "../../../public/GROOV_PERI_PERI.png";
import truffleImg from "../../../public/GROOV_TRUFFLE.png";
import tiramisuImg from "../../../public/GROOV_TIRAMISU.png";
import MenuNavbar from "../navbar";

const foodItems = [
  {
    lines: ["CLASSIC", "SALTED"],
    label: "Classic Salted Fries",
    description: "Plain old fries with a pinch of salt.",
    price: "₹205",
    image: classicSaltedImg,
    ink: "#6B4300",
    shadow: "#E2A610",
    pillOuter: "#B07A0A",
    pillInner: "#3D2600",
    pillText: "#F6D98A",
    imageWidth: "w-[88%]",
  },
  {
    lines: ["PERI PERI"],
    headlineSize:
      "text-[clamp(3rem,23vw,5.5rem)] whitespace-nowrap tracking-[0.02em] origin-right scale-x-105",
    label: "Peri Peri Fries",
    description:
      "A spicy, tangy blast of flavour from our in-house spice mix.",
    price: "₹235",
    image: periPeriImg,
    ink: "#8F1D0A",
    shadow: "#E8532B",
    pillOuter: "#B8300F",
    pillInner: "#4A0F05",
    pillText: "#FFC9B3",
    imageWidth: "w-[88%]",
  },
  {
    lines: ["TRUFFLE", "PARMESAN"],
    headlineSize: "text-[clamp(2.75rem,20.5vw,5rem)] whitespace-nowrap",
    label: "Truffle Parmesan Fries",
    description: "Rich truffle essence and garlic with freshly grated parmesan.",
    price: "₹305",
    image: truffleImg,
    ink: "#2A1A10",
    shadow: "#8C6A3F",
    pillOuter: "#5A4126",
    pillInner: "#1E130B",
    pillText: "#E8D3AE",
    imageWidth: "w-[88%]",
  },
  {
    lines: ["THE GROOV", "TIRAMISU"],
    priceBelow: true,
    label: "The GROOV Tiramisu",
    description:
      "Not just a simple tiramisu, with a special hit of chocolate ganache right in the middle.",
    price: "₹375",
    image: tiramisuImg,
    ink: "#462112",
    shadow: "#A65A26",
    pillOuter: "#A65A26",
    pillInner: "#4B210F",
    pillText: "#E8C5A5",
    imageWidth: "w-[92%]",
  },
];

export default function MenuFoodPage() {
  return (
    <main
      className="flex min-h-dvh w-full flex-col items-center overflow-x-hidden text-black"
      style={{
        backgroundColor: "#C4C4C9",
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='greySandpaper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 0 0.2  0.85 0 0 0 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23greySandpaper)' opacity='0.26'/%3E%3C/svg%3E"), linear-gradient(160deg, #CECED2 0%, #B6B6BC 55%, #C6C6CB 100%)`,
      }}
    >
      <MenuNavbar />

      <section className="w-full max-w-[430px] px-4 pt-24 pb-16">
        {/* Items */}
        <div className="flex flex-col">
          {foodItems.map((item, index) => {
            const isRight = index % 2 === 1;

            return (
              <article
                key={item.label}
                className="border-t border-black/20 py-10 first:border-t-0"
              >
                {/* Index */}
                <p
                  className={`font-display mb-2 text-[10px] font-semibold tracking-[0.3em] text-[#2B170E]/70 ${
                    isRight ? "text-right" : "text-left"
                  }`}
                >
                  0{index + 1} / 0{foodItems.length}
                </p>

                {/* Headline */}
                <h2
                  className={`font-block relative z-0 leading-[0.84] tracking-[-0.01em] select-none pointer-events-none ${
                    item.headlineSize ?? "text-[clamp(3.2rem,25vw,6.25rem)]"
                  } ${isRight ? "text-right" : "text-left"}`}
                  style={{
                    color: item.ink,
                    textShadow: `3px 3px 0px ${item.shadow}`,
                  }}
                >
                  {item.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>

                {/* Image + price/description */}
                <div className="relative z-10 -mt-4">
                  <div
                    className={`flex ${
                      item.priceBelow
                        ? "justify-center"
                        : isRight
                          ? "justify-start"
                          : "justify-end"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      priority={index === 0}
                      className={`${item.imageWidth} h-auto object-contain select-none pointer-events-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]`}
                    />
                  </div>

                  <div
                    className={
                      item.priceBelow
                        ? "mt-4 flex items-center justify-between gap-4"
                        : `absolute bottom-2 z-20 flex w-[36%] flex-col gap-2 ${
                            isRight
                              ? "right-0 items-end text-right"
                              : "left-0 items-start text-left"
                          }`
                    }
                  >
                    <div
                      className="shrink-0 rounded-full px-2.5 py-1.5 shadow-sm"
                      style={{ backgroundColor: item.pillOuter }}
                    >
                      <div
                        className="rounded-full px-3.5 py-0.5 text-[12px] font-semibold tracking-wide tabular-nums"
                        style={{
                          backgroundColor: item.pillInner,
                          color: item.pillText,
                        }}
                      >
                        {item.price}
                      </div>
                    </div>

                    <p
                      className={`font-menu text-[11px] leading-[1.4] font-semibold ${
                        item.priceBelow
                          ? "text-[#2B170E]"
                          : "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
