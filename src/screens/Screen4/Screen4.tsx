import React from "react";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";
import { NavigationSection } from "./sections/NavigationSection/NavigationSection";

const paginationData = [
  { number: 1, active: true },
  { number: 2, active: false },
];

export const Screen4 = (): JSX.Element => {
  return (
    <div
      className="bg-[#444444] border border-solid border-[#ffffff1a] w-full min-w-[1913px] min-h-[3467px] flex relative"
      data-model-id="2074:9114"
    >
      <div className="mt-[100px] ml-[100px] mr-[100px] flex-1 mb-[100px] w-[1713px] relative bg-white overflow-y-scroll">
        <div className="absolute w-full h-full top-0 left-0 bg-white overflow-y-scroll" />

        <NavigationSection />
        <HeaderSection />
        <main className="flex flex-col w-full h-[calc(100%_+_1869px)] items-start pt-2 pb-10 px-[216.5px] absolute top-[195px] left-0">
          <div className="flex flex-col max-w-screen-xl items-start gap-10 px-10 py-0 relative w-full flex-[0_0_auto]">
            <MainContentSection />
            <nav
              className="flex items-center justify-center gap-2 relative self-stretch w-full flex-[0_0_auto]"
              aria-label="Pagination"
            >
              {paginationData.map((item) => (
                <button
                  key={item.number}
                  className={`all-[unset] box-border flex w-9 h-9 px-4 py-2 relative rounded-[16777200px] shadow-[0px_1px_2px_#0000000d] items-center justify-center ${
                    item.active
                      ? "bg-[#f97805]"
                      : "bg-white border border-solid border-neutral-200"
                  }`}
                  aria-current={item.active ? "page" : undefined}
                  aria-label={`Go to page ${item.number}`}
                >
                  <span
                    className={`mt-[-1.00px] ml-[-2.00px] mr-[-2.00px] text-sm leading-5 relative flex items-center justify-center w-fit [font-family:'Roboto',Helvetica] font-medium text-center tracking-[0] whitespace-nowrap ${
                      item.active ? "text-[#f9f9f9]" : "text-neutral-950"
                    }`}
                  >
                    {item.number}
                  </span>
                </button>
              ))}

              <button
                className="flex w-9 h-9 p-px relative bg-white rounded-[16777200px] border border-solid border-neutral-200 shadow-[0px_1px_2px_#0000000d] items-center justify-center"
                aria-label="Next page"
              >
                <img
                  className="relative w-4 h-4"
                  alt=""
                  src="/img/component-1-118.svg"
                />
              </button>
            </nav>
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
              className="absolute top-[7px] right-[11px] w-[13px] h-[13px] rotate-45 opacity-60"
              aria-label="Close notification"
            >
              <div className="absolute top-[5px] left-px w-[13px] h-[3px] bg-[#666666]" />
              <div className="absolute top-0 left-[5px] w-[3px] h-[13px] bg-[#666666]" />
            </button>
          </div>
        </aside>

        <button
          className="flex flex-col w-12 h-12 items-start absolute left-[1645px] bottom-5"
          aria-label="Chat support"
        >
          <div className="flex w-12 h-12 items-start justify-center relative rounded-3xl overflow-hidden">
            <div className="relative w-12 h-12">
              <div className="w-12 flex bg-[#2392ec] rounded-3xl overflow-hidden">
                <div className="flex w-12 relative h-12 items-center justify-center">
                  <img
                    className="relative w-6 h-6"
                    alt=""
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
