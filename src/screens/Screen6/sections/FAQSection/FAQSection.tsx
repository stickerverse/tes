import React from "react";

export const FAQSection = (): JSX.Element => {
  return (
    <section className="w-[calc(100%_-_513px)] items-start justify-center gap-8 top-[6445px] left-64 flex absolute">
      <div className="flex flex-col w-[584px] items-start gap-8 pt-0 pb-20 px-0 relative">
        <div className="self-stretch h-[28.5px] relative w-full">
          <p className="absolute top-0 left-0 w-[94px] h-7 font-www-vinylstatus-com-hiragino-sans-w0 font-[number:var(--www-vinylstatus-com-hiragino-sans-w0-font-weight)] text-[#f97805] text-[length:var(--www-vinylstatus-com-hiragino-sans-w0-font-size)] tracking-[var(--www-vinylstatus-com-hiragino-sans-w0-letter-spacing)] leading-[var(--www-vinylstatus-com-hiragino-sans-w0-line-height)] whitespace-nowrap flex items-center justify-center [font-style:var(--www-vinylstatus-com-hiragino-sans-w0-font-style)]">
            ★ ★ ★ ★ ★
          </p>

          <p className="absolute top-px left-[113px] w-[353px] h-7 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-lg tracking-[0] leading-7 whitespace-nowrap">
            Rated 4.9 out of 5 by over 5,000+ customers
          </p>
        </div>

        <div className="relative self-stretch w-full h-[368px]">
          <div className="w-full items-start absolute top-0 left-0 flex flex-col">
            <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-1 font-[number:var(--www-vinylstatus-com-semantic-heading-1-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-heading-1-font-size)] tracking-[var(--www-vinylstatus-com-semantic-heading-1-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-1-line-height)] [font-style:var(--www-vinylstatus-com-semantic-heading-1-font-style)]">
              250 stickers for
              <br />
              $100
            </h1>
          </div>

          <div className="items-start absolute top-[164px] left-0 flex flex-col w-full">
            <h2 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[40px] tracking-[0] leading-[50px]">
              Custom 3&#34;x3&#34; die cut
              <br />
              stickers
            </h2>
          </div>

          <div className="flex flex-col w-full items-start absolute top-[272px] left-0">
            <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-base tracking-[0] leading-6">
              Vinyl provides vibrant color and a sleek finish that really stands
              out. Die cut vinyl
              <br />
              stickers are extremely versatile – stick them on car windows,
              banners, product
              <br />
              packaging, promotional items and more. Promote your business in
              style with
              <br />
              vibrant custom vinyl die cut stickers cut precisely to your
              specifications.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-2 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
          <div className="inline-flex items-start justify-center relative flex-[0_0_auto]">
            <button
              className="all-[unset] box-border flex w-[450px] items-center justify-center px-8 py-5 relative bg-[#d99836] rounded-[100px] shadow-[0px_1px_2px_#0000000d] hover:bg-[#c8872f] focus:outline-none focus:ring-2 focus:ring-[#d99836] focus:ring-offset-2 transition-colors duration-200"
              type="button"
              aria-label="Order Custom Die Cut Stickers"
            >
              <span className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-button-title font-[number:var(--www-vinylstatus-com-semantic-button-title-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-button-title-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-button-title-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-button-title-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-button-title-font-style)]">
                Custom Die Cut Stickers
              </span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
            <div className="max-w-[584px] flex flex-col w-5 items-start relative">
              <div className="flex flex-col w-5 h-5 items-center justify-center relative">
                <img
                  className="relative w-5 h-5"
                  alt="Satisfaction guarantee checkmark"
                  src="/img/component-1-150.svg"
                />
              </div>
            </div>

            <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
              <p className="text-center leading-[21px] relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm tracking-[0] whitespace-nowrap">
                101% Satisfaction Guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative flex-1 grow h-[584px] bg-[url(/img/250-stickers-for-100.png)] bg-cover bg-[50%_50%]"
        role="img"
        aria-label="250 stickers for $100 product showcase"
      />
    </section>
  );
};
