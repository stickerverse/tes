import React from "react";

export const ModalOverlaySection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
      <div className="flex flex-col min-w-[762px] min-h-[212px] items-center pt-px pb-[27px] px-px relative self-stretch w-full flex-[0_0_auto] overflow-y-scroll bg-[url(/img/html-body.svg)] bg-cover bg-[50%_50%]">
        <header className="inline-flex flex-col items-start pt-8 pb-2 px-8 relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
            <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-inter-bold font-[number:var(--www-redbubble-com-inter-bold-font-weight)] text-[#19124f] text-[length:var(--www-redbubble-com-inter-bold-font-size)] text-center tracking-[var(--www-redbubble-com-inter-bold-letter-spacing)] leading-[var(--www-redbubble-com-inter-bold-line-height)] [font-style:var(--www-redbubble-com-inter-bold-font-style)]">
              Sign up.
              <br />
              Get 25% off your first order.
            </h1>
          </div>
        </header>

        <div
          className="flex flex-col w-[4.66%] h-20 items-center absolute top-[30px] left-[5.05%]"
          aria-hidden="true"
        >
          <div className="relative max-w-20 w-20 max-h-20 h-20 ml-[-0.05px] mr-[-0.05px] bg-[url(/img/smiley-png.png)] bg-cover bg-[50%_50%]" />
        </div>

        <div
          className="flex flex-col w-[5.83%] h-[100px] items-center absolute top-[91px] left-[89.12%]"
          aria-hidden="true"
        >
          <div className="relative max-w-[106px] w-[100px] max-h-[106px] h-[76px] ml-[-0.06px] mr-[-0.06px] bg-[url(/img/stars-png.png)] bg-cover bg-[50%_50%]" />
        </div>

        <div className="flex flex-col w-[248px] h-20 items-start pt-2 pb-8 px-8 relative">
          <button
            className="flex flex-col w-[184px] h-10 items-start justify-center relative bg-transparent border-0 outline-none cursor-pointer"
            type="button"
            aria-label="Sign up to get 25% off your first order"
          >
            <div className="flex items-center justify-center px-[7px] py-0.5 relative flex-1 self-stretch w-full grow bg-[#ff596f] rounded-[30px] hover:bg-[#e54d63] transition-colors duration-200">
              <span className="relative flex items-center justify-center flex-1 font-www-redbubble-com-semantic-button font-[number:var(--www-redbubble-com-semantic-button-font-weight)] text-white text-[length:var(--www-redbubble-com-semantic-button-font-size)] text-center tracking-[var(--www-redbubble-com-semantic-button-letter-spacing)] leading-[var(--www-redbubble-com-semantic-button-line-height)] [font-style:var(--www-redbubble-com-semantic-button-font-style)]">
                Sign Up
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
