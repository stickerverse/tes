import React from "react";
import { BackgroundSection } from "./sections/BackgroundSection/BackgroundSection";
import { CallToActionSection } from "./sections/CallToActionSection/CallToActionSection";
import { CustomStickersSection } from "./sections/CustomStickersSection/CustomStickersSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { FeaturesSection } from "./sections/FeaturesSection/FeaturesSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { GallerySection } from "./sections/GallerySection/GallerySection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";
import { PricingSection } from "./sections/PricingSection/PricingSection";
import { TestimonialsSection } from "./sections/TestimonialsSection/TestimonialsSection";

const socialIcons = [
  { src: "/img/component-1-134.svg", alt: "Social Icon 1" },
  { src: "/img/component-1-135.svg", alt: "Social Icon 2" },
  { src: "/img/component-1-136.svg", alt: "Social Icon 3" },
  { src: "/img/component-1-137.svg", alt: "Social Icon 4" },
];

const promoMessages = [
  "$20 OFF orders of $150 or more. Use Promo Code: 20FREE",
  "Free shipping on orders $50+",
];

export const Screen6 = (): JSX.Element => {
  return (
    <div
      className="bg-[#444444] border border-solid border-[#ffffff1a] w-full min-w-[1913px] min-h-[9734px] flex relative"
      data-model-id="2074:13361"
    >
      <div className="mt-[100px] ml-[100px] mr-[100px] flex-1 mb-[100px] w-[1713px] relative bg-white overflow-y-scroll">
        <div className="absolute w-full h-full top-0 left-0 bg-white overflow-y-scroll" />

        <header className="flex flex-col w-full items-start px-[256.5px] py-2.5 absolute top-0 left-0 bg-[#f97805]">
          <div className="flex items-center justify-center relative self-stretch w-full flex-[0_0_auto]">
            <nav
              className="flex w-[400px] items-center gap-1 relative"
              aria-label="Social media links"
            >
              {socialIcons.map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="inline-flex items-start p-[9px] flex-[0_0_auto] rounded-[16777200px] flex-col relative border border-solid border-white hover:bg-white hover:bg-opacity-10 transition-colors"
                  aria-label={icon.alt}
                >
                  <div className="inline-flex items-start relative flex-[0_0_auto]">
                    <img
                      className="relative w-5 h-5"
                      alt={icon.alt}
                      src={icon.src}
                    />
                  </div>
                </a>
              ))}
            </nav>

            <div className="flex flex-col w-[400px] items-start relative">
              {promoMessages.map((message, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]"
                >
                  <p className="self-stretch [font-family:'Roboto',Helvetica] font-bold text-white text-[15px] text-center tracking-[0] leading-[22.5px] relative flex items-center justify-center mt-[-1.00px]">
                    {message}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex w-[400px] items-start justify-end relative">
              <button className="inline-flex h-10 items-center justify-center px-[25px] py-px relative flex-[0_0_auto] bg-[#ffffff01] rounded-3xl border border-solid border-neutral-200 shadow-[0px_1px_2px_#0000000d] hover:bg-white hover:bg-opacity-10 transition-colors">
                <span className="relative w-fit [font-family:'Roboto',Helvetica] font-medium text-white text-sm text-center tracking-[0] leading-5 whitespace-nowrap flex items-center justify-center">
                  Get In Touch With Us!
                </span>
              </button>
            </div>
          </div>
        </header>

        <HeaderSection />

        <main className="flex flex-col w-full h-[calc(100%_+_8136px)] items-start absolute top-[195px] left-0 bg-white">
          <div className="relative self-stretch w-full h-[8951.21px] overflow-y-scroll">
            <HeroSection />
            <MainContentSection />
            <FeaturesSection />
            <CustomStickersSection />
            <TestimonialsSection />
            <GallerySection />
            <PricingSection />
            <FAQSection />
            <BackgroundSection />
            <CallToActionSection />
          </div>
        </main>

        <FooterSection />

        <aside className="inline-flex flex-col items-center absolute left-2.5 bottom-2.5 rounded-[7px]">
          <div className="flex w-[330px] min-h-[60px] items-center p-px relative flex-[0_0_auto] bg-white rounded-[7px] overflow-hidden border border-solid border-[#ececec] shadow-[0px_5px_20px_#00000026]">
            <div className="flex flex-col w-[79px] h-[65px] items-start px-[7px] py-0 relative">
              <div className="flex w-[65px] h-[65px] items-center justify-center relative">
                <div className="relative max-w-[65px] w-[65px] max-h-[65px] h-[65px] bg-[url(/img/provesource-social-proof-notification-image-5.png)] bg-cover bg-[50%_50%]" />
              </div>
            </div>

            <div className="inline-flex flex-col items-start pl-0 pr-[7px] pt-[9px] pb-[11px] relative flex-[0_0_auto]">
              <div className="flex flex-col items-start pl-0 pr-2.5 py-0 relative self-stretch w-full flex-[0_0_auto]">
                <div className="inline-flex items-start relative flex-[0_0_auto]">
                  <p className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-link font-[number:var(--www-vinylstatus-com-semantic-link-font-weight)] text-black text-[length:var(--www-vinylstatus-com-semantic-link-font-size)] tracking-[var(--www-vinylstatus-com-semantic-link-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-link-line-height)] [font-style:var(--www-vinylstatus-com-semantic-link-font-style)]">
                    Get 100 Custom T-Shirts for $3.99 each
                    <br />
                    (normally $1500)
                  </p>
                </div>
              </div>
            </div>

            <button
              className="absolute top-[7px] right-[11px] w-[13px] h-[13px] rotate-45 opacity-60 hover:opacity-80 transition-opacity"
              aria-label="Close notification"
            >
              <div className="absolute top-[5px] left-px w-[13px] h-[3px] bg-[#666666]" />
              <div className="absolute top-0 left-[5px] w-[3px] h-[13px] bg-[#666666]" />
            </button>
          </div>
        </aside>

        <button
          className="flex flex-col w-12 h-12 items-start absolute left-[1645px] bottom-5 hover:scale-110 transition-transform"
          aria-label="Scroll to top"
        >
          <div className="flex w-12 h-12 items-start justify-center relative rounded-3xl overflow-hidden">
            <div className="relative w-12 h-12">
              <div className="w-12 flex bg-[#2392ec] rounded-3xl overflow-hidden">
                <div className="flex w-12 relative h-12 items-center justify-center">
                  <img
                    className="relative w-6 h-6"
                    alt="Scroll to top"
                    src="/img/component-1-170.svg"
                  />
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
