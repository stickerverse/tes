import React from "react";

const features = [
  {
    id: 1,
    title: "Durability",
    description:
      "They can withstand various weather\nconditions, UV exposure, and frequent\nhandling without fading or peeling.",
    image: "/img/durability-2.png",
    position: { top: 0, left: "calc(50.00% - 474px)" },
  },
  {
    id: 2,
    title: "Versatility",
    description:
      "From vibrant colors to intricate designs,\nvinyl stickers can be tailored to suit any\npurpose or branding need.",
    image: "/img/versatility-2.png",
    position: { top: 0, left: "calc(50.00% - 150px)" },
  },
  {
    id: 3,
    title: "Vibrant Graphics",
    description:
      "Vinyl stickers boast vibrant, eye-catching\ngraphics that make your designs pop.",
    image: "/img/vibrant-graphics-2.png",
    position: { top: 0, left: "calc(50.00% + 174px)" },
  },
  {
    id: 4,
    title: "Premium Quality",
    description:
      "We source our materials from trusted\nsuppliers and ensure that each product\nmeets rigorous standards for durability\nand performance.",
    image: "/img/premium-quality-2.png",
    position: { top: 287, left: "calc(50.00% - 474px)" },
  },
  {
    id: 5,
    title: "Quick Turnaround Time",
    description:
      "We understand the importance of timely\ndelivery, which is why we offer a quick\nturnaround time on all orders.",
    image: "/img/quick-turnaround-time-2.png",
    position: { top: 287, left: "calc(50.00% - 150px)" },
  },
  {
    id: 6,
    title: "Worldwide Shipping",
    description:
      "Whether you're in the heart of a bustling\ncity or a remote rural area, we'll ensure that\nyour vinyl stickers reach you in a timely\nmanner.",
    image: "/img/worldwide-shipping-3.png",
    position: { top: 287, left: "calc(50.00% + 174px)" },
  },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="items-center gap-5 px-[70px] py-10 flex flex-col w-[1713px] relative flex-[0_0_auto]">
      <header className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
        <h1 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#6ec1e4] text-[42px] text-center tracking-[0] leading-[50px]">
          Why Choose Vinyl Status?
        </h1>
      </header>

      <div className="flex flex-col w-[786.5px] items-center relative flex-[0_0_auto]">
        <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
          At Vinyl Status, we stand out from the rest for six big reasons:
        </p>
      </div>

      <div className="relative max-w-screen-xl w-[1280px] h-[703px]">
        <div className="absolute w-[calc(100%_-_80px)] top-0 left-10 h-[555px]">
          {features.map((feature) => (
            <article
              key={feature.id}
              className={`flex flex-col w-[300px] ${feature.id <= 3 ? "h-[calc(100%_-_308px)]" : "h-[calc(100%_-_287px)]"} items-center p-4 absolute`}
              style={{
                top: feature.position.top,
                left: feature.position.left,
              }}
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
                    {feature.description.split("\n").map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        {index < feature.description.split("\n").length - 1 && (
                          <br />
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col w-[calc(100%_-_80px)] items-center absolute top-[575px] left-10">
          <button
            className="flex w-[450px] items-center justify-center px-8 py-5 relative flex-[0_0_auto] bg-[#f97805] rounded-[100px] shadow-[0px_1px_2px_#0000000d] hover:bg-[#e66d04] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#f97805] focus:ring-offset-2"
            type="button"
            aria-label="Shop Vinyl Status products"
          >
            <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center leading-8 whitespace-nowrap flex items-center justify-center tracking-[0]">
              Shop Vinyl Status
            </span>
          </button>
        </div>

        <div className="flex w-[calc(100%_-_80px)] items-center justify-center gap-2 absolute top-[663px] left-10">
          <div className="flex flex-col max-w-[1200px] w-5 items-start relative">
            <div className="flex flex-col w-5 h-5 items-center justify-center relative">
              <img
                className="relative w-5 h-5"
                alt="Satisfaction guarantee checkmark"
                src="/img/component-1-198.svg"
              />
            </div>
          </div>

          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm tracking-[0] leading-5 whitespace-nowrap">
              101% Satisfaction Guaranteed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
