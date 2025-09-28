import React from "react";

export const MainContentSection = (): JSX.Element => {
  return (
    <section
      className="flex w-[1713px] h-[50px] items-center justify-center relative bg-[#755eed]"
      role="banner"
      aria-label="Flash sale promotion"
    >
      <div className="inline-flex items-center justify-center relative flex-[0_0_auto]">
        <div className="inline-flex flex-col items-start pl-0 pr-[15px] py-0 relative flex-[0_0_auto]">
          <img
            className="relative w-6 h-6"
            alt="Previous promotion"
            src="/img/component-2-29.svg"
            role="button"
            tabIndex={0}
            aria-label="View previous promotion"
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
            alt="Next promotion"
            src="/img/component-2-30.svg"
            role="button"
            tabIndex={0}
            aria-label="View next promotion"
          />
        </div>
      </div>
    </section>
  );
};
