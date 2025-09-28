import React from "react";

const features = [
  {
    id: 1,
    icon: "/img/durability-icon-2.png",
    title: "Built To Last",
    description:
      "They can withstand various weather conditions, UV exposure, and frequent handling without fading or peeling.",
  },
  {
    id: 2,
    icon: "/img/quality-icon-2.png",
    title: "DESIGNED YOUR WAY",
    description:
      "From vibrant colors to intricate designs, vinyl stickers can be tailored to suit any purpose or branding need.",
  },
  {
    id: 3,
    icon: "/img/component-1-145.svg",
    title: "EYE-CATCHING",
    description:
      "Vinyl stickers boast vibrant, eye-catching graphics that make your designs pop.",
  },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="flex-col w-full items-start px-[70px] py-8 top-[928px] left-0 bg-black flex absolute">
      <div className="relative self-stretch w-full h-[152.25px]">
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className={`flex flex-col w-[calc(100%_-_1070px)] h-full items-start gap-3 absolute top-0 ${
              index === 0
                ? "left-0"
                : index === 1
                  ? "left-[535px]"
                  : "left-[1070px]"
            }`}
          >
            <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
              {feature.icon.endsWith(".svg") ? (
                <div className="flex flex-col max-w-[503px] w-9 h-9 items-start relative">
                  <div className="flex flex-col w-9 h-9 items-center justify-center relative">
                    <img
                      className="relative w-9 h-9"
                      alt={`${feature.title} icon`}
                      src={feature.icon}
                    />
                  </div>
                </div>
              ) : (
                <div
                  className="relative max-w-[503px] w-9 h-9 bg-cover bg-[50%_50%]"
                  style={{ backgroundImage: `url(${feature.icon})` }}
                  role="img"
                  aria-label={`${feature.title} icon`}
                />
              )}
            </div>

            <div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto] mb-[-0.75px]">
              <div className="items-center relative self-stretch w-full flex-[0_0_auto] flex flex-col">
                <h3 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-7">
                  {feature.title}
                </h3>
              </div>

              <div className="flex flex-col max-w-[235px] w-[235px] items-center relative flex-[0_0_auto]">
                <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[22.8px]">
                  {feature.description.split("\n").map((line, lineIndex) => (
                    <React.Fragment key={lineIndex}>
                      {line}
                      {lineIndex <
                        feature.description.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>

            {index < features.length - 1 && (
              <div className="absolute h-full top-0 -right-4 w-px bg-white" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
