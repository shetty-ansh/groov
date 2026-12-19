import MenuNavbar from "../navbar";

export default function MenuFoodPage() {
  return (
    <main
      className="flex min-h-dvh w-full flex-col items-center overflow-x-hidden text-black"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px), linear-gradient(125deg, #b5b5b5 0%, #ebebeb 30%, #9a9a9a 55%, #e2e2e2 82%, #adadad 100%)",
      }}
    >
      <MenuNavbar />

      <section className="flex flex-1 w-full max-w-[430px] items-center justify-center px-4 py-16">
        <h2 className="font-display text-lg font-bold tracking-[0.18em] text-[#3B1A0D]">
          FOOD
        </h2>
      </section>
    </main>
  );
}
