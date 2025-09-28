import React from "react";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";

export const ThestickerverseCom = (): JSX.Element => {
  return (
    <div
      className="bg-[#444444] border border-solid border-[#ffffff1a] w-full min-h-screen flex justify-center items-start relative"
      data-model-id="2073:10236"
    >
      <div className="flex flex-col items-start bg-white overflow-y-scroll relative max-w-[1200px] xl:max-w-[1400px] 2xl:max-w-[1713px] w-full min-h-[815px] my-4 sm:my-8 lg:my-12 mx-4 shadow-xl rounded-lg">
        <header className="flex w-full h-[50px] items-center justify-center relative bg-[#755eed] rounded-t-lg">
          <div className="inline-flex items-center justify-center relative flex-[0_0_auto]">
            <div className="inline-flex flex-col items-start pl-0 pr-[15px] py-0 relative flex-[0_0_auto]">
              <img
                className="relative w-6 h-6"
                alt="Flash sale icon"
                src="/img/component-2-29.svg"
              />
            </div>

            <div className="inline-flex flex-col items-start pl-0 pr-2.5 py-0 relative flex-[0_0_auto]">
              <div className="inline-flex flex-col min-w-[281.53px] items-center relative flex-[0_0_auto]">
                <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[21px] whitespace-nowrap">
                  <span className="font-[number:var(--www-redbubble-com-semantic-link-underline-font-weight)] underline font-www-redbubble-com-semantic-link-underline [font-style:var(--www-redbubble-com-semantic-link-underline-font-style)] tracking-[var(--www-redbubble-com-semantic-link-underline-letter-spacing)] leading-[var(--www-redbubble-com-semantic-link-underline-line-height)] text-[length:var(--www-redbubble-com-semantic-link-underline-font-size)]">
                    FLASH SALE: 25% Off Sitewide
                  </span>

                  <span className="font-www-redbubble-com-semantic-link font-[number:var(--www-redbubble-com-semantic-link-font-weight)] text-white text-[length:var(--www-redbubble-com-semantic-link-font-size)] tracking-[var(--www-redbubble-com-semantic-link-letter-spacing)] leading-[var(--www-redbubble-com-semantic-link-line-height)] [font-style:var(--www-redbubble-com-semantic-link-font-style)]">
                    {" "}
                    ends soon
                  </span>
                </p>
              </div>
            </div>

            <div className="inline-flex flex-col items-start pl-[15px] pr-0 py-0 relative flex-[0_0_auto]">
              <img
                className="relative w-6 h-6"
                alt="Flash sale icon"
                src="/img/component-2-30.svg"
              />
            </div>
          </div>
        </header>

        <HeaderSection />
        <MainContentSection />
        <FooterSection />

        <div className="absolute w-full top-[9166px] left-0 h-px">
          <div className="flex flex-col w-12 h-12 items-start absolute left-[1645px] bottom-[8371px]">
            <div className="flex w-12 h-12 items-start justify-center relative rounded-3xl overflow-hidden">
              <div className="relative w-12 h-12">
                <div className="w-12 flex bg-[#2392ec] rounded-3xl overflow-hidden">
                  <button
                    className="flex w-12 relative h-12 items-center justify-center cursor-pointer"
                    aria-label="Scroll to top"
                  >
                    <img
                      className="relative w-6 h-6"
                      alt="Scroll to top"
                      src="/img/component-1-43.svg"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute w-full top-[9166px] left-0 h-px" />
      </div>
    </div>
  );
};
