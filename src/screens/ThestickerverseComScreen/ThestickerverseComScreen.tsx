import React from "react";
import { DashboardSection } from "./sections/DashboardSection/DashboardSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";

export const ThestickerverseComScreen = (): JSX.Element => {
  return (
    <div
      className="bg-[#444444] border border-solid border-[#ffffff1a] w-full min-w-[1913px] min-h-[1675px] flex relative"
      data-model-id="2074:9711"
    >
      <main className="mt-[100px] ml-[100px] mr-[100px] flex-1 mb-[100px] w-[1713px] relative bg-white overflow-y-scroll">
        <div className="absolute w-full h-full top-0 left-0 bg-white" />

        <HeaderSection />
        <DashboardSection />
        <MainContentSection />
        <FooterSection />

        <aside className="absolute w-full top-[1498px] left-0 h-px flex items-end">
          <div className="inline-flex mb-[692.8px] w-[330px] h-[67px] ml-2.5 relative flex-col items-center rounded-[7px]">
            <div className="w-[330px] min-h-[60px] items-center p-px rounded-[7px] border-[#ececec] shadow-[0px_5px_20px_#00000026] flex relative flex-[0_0_auto] bg-white overflow-hidden border border-solid">
              <div className="flex flex-col w-[79px] h-[65px] items-start px-[7px] py-0 relative">
                <div className="flex w-[65px] h-[65px] items-center justify-center relative">
                  <img
                    className="relative max-w-[65px] w-[65px] max-h-[65px] h-[65px] object-cover rounded"
                    src="/img/provesource-social-proof-notification-image-5.png"
                    alt="Custom T-Shirts promotional image"
                  />
                </div>
              </div>

              <div className="inline-flex flex-col items-start pl-0 pr-[7px] pt-[9px] pb-[11px] relative flex-[0_0_auto]">
                <div className="flex flex-col items-start pl-0 pr-2.5 py-0 relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-link font-[number:var(--www-vinylstatus-com-semantic-link-font-weight)] text-black text-[length:var(--www-vinylstatus-com-semantic-link-font-size)] tracking-[var(--www-vinylstatus-com-semantic-link-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-link-line-height)] [font-style:var(--www-vinylstatus-com-semantic-link-font-style)]">
                    Get 100 Custom T-Shirts for $3.99 each
                    <br />
                    (normally $1500)
                  </p>
                </div>
              </div>

              <button
                className="absolute top-[7px] right-[11px] w-[13px] h-[13px] rotate-45 opacity-60 cursor-pointer hover:opacity-80 transition-opacity"
                aria-label="Close notification"
              >
                <div className="absolute top-[5px] left-px w-[13px] h-[3px] bg-[#666666]" />
                <div className="absolute top-0 left-[5px] w-[3px] h-[13px] bg-[#666666]" />
              </button>
            </div>
          </div>
        </aside>

        <button className="absolute left-[1645px] bottom-5 w-12 h-12 flex bg-[#2392ec] rounded-3xl shadow-[0px_2px_32px_#00000029,0px_1px_6px_#0000000f] hover:bg-[#1e7bc7] transition-colors cursor-pointer">
          <div className="flex w-12 h-12 relative items-center justify-center">
            <img
              className="relative w-6 h-6"
              alt="Help or support icon"
              src="/img/component-1-66.svg"
            />
          </div>
        </button>
      </main>
    </div>
  );
};
