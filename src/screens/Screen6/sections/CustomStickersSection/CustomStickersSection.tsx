import React from "react";

const featuresData = [
  {
    id: 1,
    image: "/img/durability-1.png",
    title: "Durability",
    description:
      "They can withstand various weather conditions, UV exposure, and frequent handling without fading or peeling.",
  },
  {
    id: 2,
    image: "/img/versatility-1.png",
    title: "Versatility",
    description:
      "From vibrant colors to intricate designs, vinyl stickers can be tailored to suit any purpose or branding need.",
  },
  {
    id: 3,
    image: "/img/vibrant-graphics-1.png",
    title: "Vibrant Graphics",
    description:
      "Vinyl stickers boast vibrant, eye-catching graphics that make your designs pop.",
  },
  {
    id: 4,
    image: "/img/premium-quality-1.png",
    title: "Premium Quality",
    description:
      "We source our materials from trusted suppliers and ensure that each product meets rigorous standards for durability and performance.",
  },
  {
    id: 5,
    image: "/img/quick-turnaround-time-1.png",
    title: "Quick Turnaround Time",
    description:
      "We understand the importance of timely delivery, which is why we offer a quick turnaround time on all orders.",
  },
  {
    id: 6,
    image: "/img/worldwide-shipping-1.png",
    title: "Worldwide Shipping",
    description:
      "Whether you're in the heart of a bustling city or a remote rural area, we'll ensure that your vinyl stickers reach you in a timely manner.",
  },
];

export const CustomStickersSection = (): JSX.Element => {
  return (
    <section className="flex-col w-full items-center gap-5 px-[70px] py-10 top-[1810px] left-0 flex absolute">
      <header className="items-center relative self-stretch w-full flex-[0_0_auto] flex flex-col">
        <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#6ec1e4] text-[42px] text-center tracking-[0] leading-[50px]">
          Why Choose Vinyl Status?
        </h2>
      </header>

      <div className="flex flex-col w-[786.5px] items-center relative flex-[0_0_auto]">
        <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
          At Vinyl Status, we stand out from the rest for six big reasons:
        </p>
      </div>

      <div className="relative max-w-screen-xl w-[1280px] h-[703px]">
        <div className="absolute w-[calc(100%_-_80px)] top-0 left-10 h-[555px]">
          {featuresData.map((feature, index) => {
            const isTopRow = index < 3;
            const columnIndex = index % 3;
            const leftPosition =
              columnIndex === 0
                ? "calc(50.00%_-_474px)"
                : columnIndex === 1
                  ? "calc(50.00%_-_150px)"
                  : "calc(50.00%_+_174px)";
            const topPosition = isTopRow ? "0" : "287px";
            const heightClass = isTopRow
              ? "h-[calc(100%_-_308px)]"
              : "h-[calc(100%_-_287px)]";

            return (
              <article
                key={feature.id}
                className={`flex flex-col w-[300px] ${heightClass} items-center p-4 absolute top-[${topPosition}] left-[${leftPosition}]`}
              >
                <div className="flex flex-col w-[100px] h-[116px] items-start pt-0 pb-4 px-0 relative">
                  <div className="flex w-[100px] h-[100px] items-center justify-center relative">
                    <div
                      className="relative flex-1 max-w-[100px] grow self-stretch bg-cover bg-[50%_50%]"
                      style={{ backgroundImage: `url(${feature.image})` }}
                      role="img"
                      aria-label={feature.title}
                    />
                  </div>
                </div>

                <div className="inline-flex flex-col min-w-[268px] items-start gap-2 relative flex-[0_0_auto]">
                  <div className="items-center relative self-stretch w-full flex-[0_0_auto] flex flex-col">
                    <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-6 font-[number:var(--www-vinylstatus-com-semantic-heading-6-font-weight)] text-[#101727] text-[length:var(--www-vinylstatus-com-semantic-heading-6-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-6-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-6-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-heading-6-font-style)]">
                      {feature.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                    <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#495565] text-sm text-center tracking-[0] leading-[21px]">
                      {feature.description
                        .split("\n")
                        .map((line, lineIndex) => (
                          <React.Fragment key={lineIndex}>
                            {line}
                            {lineIndex <
                              feature.description.split("\n").length - 1 && (
                              <br />
                            )}
                          </React.Fragment>
                        ))}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="flex flex-col w-[calc(100%_-_80px)] items-center absolute top-[575px] left-10">
          <button
            className="flex w-[450px] items-center justify-center px-8 py-5 relative flex-[0_0_auto] bg-[#f97805] rounded-[100px] shadow-[0px_1px_2px_#0000000d] hover:bg-[#e66d04] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#f97805] focus:ring-offset-2"
            aria-label="Shop Vinyl Status products"
          >
            <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center tracking-[0] leading-8 whitespace-nowrap flex items-center justify-center">
              Shop Vinyl Status
            </span>
          </button>
        </div>

        <div className="flex w-[calc(100%_-_80px)] items-center justify-center gap-2 absolute top-[663px] left-10">
          <div className="max-w-[1200px] flex flex-col w-5 items-start relative">
            <div className="flex flex-col w-5 h-5 items-center justify-center relative">
              <img
                className="relative w-5 h-5"
                alt="Satisfaction guarantee checkmark"
                src="/img/component-1-149.svg"
              />
            </div>
          </div>

          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <p className="leading-5 relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm tracking-[0] whitespace-nowrap">
              101% Satisfaction Guaranteed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
