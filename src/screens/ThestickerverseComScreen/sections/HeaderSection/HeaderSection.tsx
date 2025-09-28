import React from "react";

export const HeaderSection = (): JSX.Element => {
  const socialIcons = [
    {
      id: 1,
      src: "/img/component-1-107.svg",
      alt: "Social media icon 1",
    },
    {
      id: 2,
      src: "/img/component-1-108.svg",
      alt: "Social media icon 2",
    },
    {
      id: 3,
      src: "/img/component-1-136.svg",
      alt: "Social media icon 3",
    },
    {
      id: 4,
      src: "/img/component-1-110.svg",
      alt: "Social media icon 4",
    },
  ];

  const promoMessages = [
    "$20 OFF orders of $150 or more. Use Promo Code: 20FREE",
    "Free shipping on orders $50+",
  ];

  return (
    <header className="flex flex-col w-full items-start px-[256.5px] py-2.5 absolute top-0 left-0 bg-[#f97805]">
      <div className="flex items-center justify-center relative self-stretch w-full flex-[0_0_auto]">
        <nav
          className="flex w-[400px] items-center gap-1 relative"
          role="navigation"
          aria-label="Social media links"
        >
          {socialIcons.map((icon) => (
            <a
              key={icon.id}
              href="#"
              className="inline-flex items-start p-[9px] flex-[0_0_auto] rounded-[16777200px] flex-col relative border border-solid border-white hover:bg-white hover:bg-opacity-10 transition-colors duration-200"
              aria-label={icon.alt}
            >
              <img className="relative w-5 h-5" alt={icon.alt} src={icon.src} />
            </a>
          ))}
        </nav>

        <div className="flex flex-col w-[400px] items-start relative">
          {promoMessages.map((message, index) => (
            <div
              key={index}
              className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]"
            >
              <p className="[font-family:'Roboto',Helvetica] font-bold text-white text-[15px] leading-[22.5px] relative flex items-center justify-center self-stretch mt-[-1.00px] text-center tracking-[0]">
                {message}
              </p>
            </div>
          ))}
        </div>

        <div className="flex w-[400px] items-start justify-end relative">
          <button
            className="inline-flex h-10 items-center justify-center px-[25px] py-px relative flex-[0_0_auto] bg-[#ffffff01] rounded-3xl border border-solid border-neutral-200 shadow-[0px_1px_2px_#0000000d] hover:bg-white hover:bg-opacity-10 transition-colors duration-200 cursor-pointer"
            type="button"
            aria-label="Contact us"
          >
            <span className="relative flex items-center justify-center w-fit [font-family:'Roboto',Helvetica] font-medium text-white text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
              Get In Touch With Us!
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
