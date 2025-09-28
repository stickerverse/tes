import React from "react";
import { BodyPaintsSection } from "./sections/BodyPaintsSection/BodyPaintsSection";
import { FrameWrapperSection } from "./sections/FrameWrapperSection/FrameWrapperSection";
import { HeaderWrapperSection } from "./sections/HeaderWrapperSection/HeaderWrapperSection";
import { SectionComponentNodeSection } from "./sections/SectionComponentNodeSection/SectionComponentNodeSection";

export const ThestickerverseComWrapper = (): JSX.Element => {
  return (
    <div
      className="bg-[#444444] border border-solid border-[#ffffff1a] w-full min-w-[1913px] min-h-[1598px] flex relative"
      data-model-id="2073:11638"
    >
      <div className="mt-[100px] ml-[100px] mr-[100px] flex-1 w-[1713px] relative bg-white overflow-y-scroll">
        <BodyPaintsSection />
        <HeaderWrapperSection />
        <FrameWrapperSection />
        <SectionComponentNodeSection />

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
              className="absolute top-[7px] right-[11px] w-[13px] h-[13px] rotate-45 opacity-60 cursor-pointer"
              aria-label="Close notification"
            >
              <div className="absolute top-[5px] left-px w-[13px] h-[3px] bg-[#666666]" />
              <div className="absolute top-0 left-[5px] w-[3px] h-[13px] bg-[#666666]" />
            </button>
          </div>
        </aside>

        <button className="flex flex-col w-12 h-12 items-start absolute left-[1645px] bottom-5 cursor-pointer">
          <div className="flex w-12 h-12 items-start justify-center relative rounded-3xl overflow-hidden">
            <div className="relative w-12 h-12">
              <div className="w-12 flex bg-[#2392ec] rounded-3xl overflow-hidden">
                <div className="flex w-12 relative h-12 items-center justify-center">
                  <img
                    className="relative w-6 h-6"
                    alt="Support chat"
                    src="/img/component-1-210.svg"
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
