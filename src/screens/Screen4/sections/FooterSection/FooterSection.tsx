import React, { useState } from "react";

const exploreLinks = [
  "Home",
  "Affiliates",
  "Application Instructions",
  "Contact Us",
  "FAQ",
];

const legalLinks = [
  "Terms Of Service",
  "Privacy Policy",
  "Refund Policy",
  "Shipping Policy",
];

export const FooterSection = (): JSX.Element => {
  const [emailValue, setEmailValue] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  const [currentStep, setCurrentStep] = useState(0);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailValue.trim()) {
      setCurrentStep(1);
    }
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneValue.trim()) {
      setCurrentStep(2);
    }
  };

  const handleContinueShopping = () => {
    setCurrentStep(0);
    setEmailValue("");
    setPhoneValue("");
  };

  return (
    <footer className="flex w-full items-start absolute top-[2879px] left-0 bg-transparent">
      <div className="flex flex-col w-[1142px] items-start pl-36 pr-16 py-[60px] relative self-stretch bg-black">
        <div className="flex items-start justify-center gap-10 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex w-[284.66px] items-start relative self-stretch">
            <div className="inline-flex flex-col items-start relative self-stretch flex-[0_0_auto]">
              <div className="inline-flex flex-col max-w-[178.18px] h-40 items-start relative">
                <div className="flex flex-col w-[178.18px] h-40 items-center justify-center p-0 relative overflow-hidden">
                  <div className="relative w-[178.27px] h-[159.98px] ml-[-0.05px] mr-[-0.05px] bg-[url(/img/vector-12.svg)] bg-[100%_100%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col w-[284.66px] items-start gap-4 relative self-stretch">
            <div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
              <h3 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-black text-white text-2xl tracking-[0] leading-9">
                Explore
              </h3>
            </div>

            <nav
              className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]"
              role="navigation"
              aria-label="Explore"
            >
              {exploreLinks.map((link, index) => (
                <div
                  key={index}
                  className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]"
                >
                  <div className="inline-flex items-start relative flex-[0_0_auto]">
                    <a
                      href="#"
                      className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base leading-6 whitespace-nowrap flex items-center justify-center tracking-[0] hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                    >
                      {link}
                    </a>
                  </div>
                </div>
              ))}
            </nav>
          </div>

          <div className="flex flex-col w-[284.66px] items-start gap-4 relative self-stretch">
            <div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
              <h3 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-black text-white text-2xl tracking-[0] leading-9">
                Legal
              </h3>
            </div>

            <nav
              className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]"
              role="navigation"
              aria-label="Legal"
            >
              {legalLinks.map((link, index) => (
                <div
                  key={index}
                  className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]"
                >
                  <div className="inline-flex items-start relative flex-[0_0_auto]">
                    <a
                      href="#"
                      className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base leading-6 whitespace-nowrap flex items-center justify-center tracking-[0] hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                    >
                      {link}
                    </a>
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-[570.99px] items-start justify-between px-6 py-0 relative self-stretch bg-[#5256f1]">
        <div className="flex flex-col h-[400px] items-start justify-center relative self-stretch w-full z-[1]">
          <div className="flex items-start justify-center relative flex-1 self-stretch w-full grow bg-[#5256f1] rounded-xl overflow-hidden">
            <div className="relative self-stretch w-[523px] ml-[-0.01px] overflow-hidden overflow-y-scroll">
              <div
                className="flex flex-col w-[523px] min-h-[420px] h-[calc(100%_+_20px)] items-center justify-center px-0 py-2.5 absolute top-0 left-[calc(50.00%_-_262px)]"
                style={{
                  transform: `translateX(${-currentStep * 100}%)`,
                  transition: "transform 0.3s ease-in-out",
                }}
              >
                <div className="inline-flex flex-col min-w-[523px] min-h-[400px] items-start pt-[39.45px] pb-[141.62px] px-8 relative flex-1 grow overflow-scroll">
                  <div className="flex flex-col items-center justify-center gap-8 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                      <div className="flex flex-col items-start gap-[20.79px] relative self-stretch w-full flex-[0_0_auto]">
                        <div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
                          <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#ecf0f1] text-2xl tracking-[0] leading-[26.4px]">
                            Unlock Exclusive Savings: Get 10%
                            <br />
                            Off!
                          </h2>
                        </div>

                        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                          <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#ecf0f1] text-base tracking-[0] leading-[17.6px]">
                            Get 10% off your next purchase when you sign up for
                            our
                            <br />
                            newsletter. Stay updated on new products and
                            promotions
                            <br />
                            while saving on premium custom stickers.
                          </p>
                        </div>
                      </div>
                    </div>

                    <form
                      onSubmit={handleEmailSubmit}
                      className="flex flex-col max-w-[600px] items-start relative w-full flex-[0_0_auto]"
                    >
                      <div className="flex items-center justify-center relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex h-[60px] items-center justify-center pl-[17px] pr-[57px] py-px flex-1 grow rounded-xl flex-col relative border border-solid border-white">
                          <div className="px-0 py-[19.25px] flex-1 grow flex flex-col min-h-[54px] items-start relative self-stretch w-full rounded overflow-hidden">
                            <input
                              className="relative self-stretch w-full border-[none] [background:none] mt-[-1.00px] [font-family:'Inter',Helvetica] font-light text-[#a4a6ad] text-base tracking-[0] leading-[normal] p-0 focus:outline-none focus:text-white"
                              placeholder="Your Email Address"
                              type="email"
                              value={emailValue}
                              onChange={(e) => setEmailValue(e.target.value)}
                              required
                              aria-label="Email address for newsletter signup"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="all-[unset] box-border flex max-w-[220px] w-[140px] h-[54px] absolute top-[calc(50.00%_-_27px)] -right-8 rounded overflow-hidden items-center justify-center bg-transparent hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#5256f1] transition-colors"
                          aria-label="Submit email"
                        >
                          <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                            <div className="relative w-fit mt-[-1.00px] [font-family:'Zapf_Dingbats-Regular',Helvetica] font-normal text-white text-xl text-center leading-[normal] whitespace-nowrap flex items-center justify-center tracking-[0]">
                              ➜
                            </div>
                          </div>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              <div
                className="inline-flex flex-col min-w-[523px] min-h-[400px] h-full items-start justify-center absolute top-0 left-[calc(50.00%_+_262px)] overflow-scroll"
                style={{
                  transform: `translateX(${-currentStep * 100}%)`,
                  transition: "transform 0.3s ease-in-out",
                }}
              >
                <div className="flex flex-col min-w-[523px] items-start pt-[39.25px] pb-10 px-8 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex flex-col items-center justify-center gap-8 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                      <div className="flex flex-col items-start gap-[20.8px] relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                          <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-[32px] text-center tracking-[0] leading-[35.2px]">
                            Don&#39;t miss out
                          </h2>
                        </div>

                        <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                          <p className="[font-family:'Inter',Helvetica] font-normal text-black text-base leading-[17.6px] relative flex items-center justify-center self-stretch mt-[-1.00px] text-center tracking-[0]">
                            Get offers and deals right on your phone as well.
                          </p>
                        </div>
                      </div>
                    </div>

                    <form
                      onSubmit={handlePhoneSubmit}
                      className="flex flex-col max-w-[600px] items-start relative w-full flex-[0_0_auto]"
                    >
                      <div className="flex items-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="flex flex-col items-center relative flex-1 grow">
                          <div className="px-[13px] py-[17.25px] flex-[0_0_auto] bg-white border border-solid border-[#a4a6ad] flex flex-col min-h-[54px] items-start relative self-stretch w-full rounded overflow-hidden">
                            <input
                              className="relative self-stretch w-full border-[none] [background:none] mt-[-1.00px] [font-family:'Inter',Helvetica] font-light text-[#a4a6ad] text-base tracking-[0] leading-[normal] p-0 focus:outline-none focus:text-black"
                              placeholder="Your phone number"
                              type="tel"
                              value={phoneValue}
                              onChange={(e) => setPhoneValue(e.target.value)}
                              required
                              aria-label="Phone number for SMS updates"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="all-[unset] box-border inline-flex min-w-[140px] max-w-[220px] min-h-[54px] pl-[37.8px] pr-[37.81px] py-4 relative flex-[0_0_auto] bg-black rounded overflow-hidden shadow-[0px_10px_20px_-6px_#0000001f] items-center justify-center hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-colors"
                        >
                          <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                            <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-white text-lg text-center tracking-[0] leading-[normal]">
                              Sign up
                            </span>
                          </div>
                        </button>
                      </div>
                    </form>

                    <div className="relative max-w-[600px] w-full h-[46px]">
                      <p className="absolute top-0 left-[calc(50.00%_-_221px)] w-[442px] h-[34px] flex items-center justify-center font-www-vinylstatus-com-inter-medium font-[number:var(--www-vinylstatus-com-inter-medium-font-weight)] text-[#6f6f7b] text-[length:var(--www-vinylstatus-com-inter-medium-font-size)] text-center tracking-[var(--www-vinylstatus-com-inter-medium-letter-spacing)] leading-[var(--www-vinylstatus-com-inter-medium-line-height)] [font-style:var(--www-vinylstatus-com-inter-medium-font-style)]">
                        By signing up via text, you agree to receive recurring
                        automated promotional and personalized
                        <br />
                        marketing text messages (e.g., cart reminders) at the
                        cell number used when signing up. Consent
                        <br />
                        is not a condition of any purchase. Reply STOP to
                        cancel. Message frequency varies. Message
                      </p>

                      <p className="absolute top-[34px] left-[calc(50.00%_-_140px)] w-36 h-3 flex items-center justify-center font-www-vinylstatus-com-inter-medium font-[number:var(--www-vinylstatus-com-inter-medium-font-weight)] text-[#6f6f7b] text-[length:var(--www-vinylstatus-com-inter-medium-font-size)] text-center tracking-[var(--www-vinylstatus-com-inter-medium-letter-spacing)] leading-[var(--www-vinylstatus-com-inter-medium-line-height)] [font-style:var(--www-vinylstatus-com-inter-medium-font-style)]">
                        and data rates may apply. View
                      </p>

                      <div className="inline-flex items-start justify-center absolute top-[34px] left-[calc(50.00%_+_4px)]">
                        <a
                          href="#"
                          className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-link-underline font-[number:var(--www-vinylstatus-com-semantic-link-underline-font-weight)] text-[#6f6f7b] text-[length:var(--www-vinylstatus-com-semantic-link-underline-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-link-underline-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-link-underline-line-height)] underline whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-link-underline-font-style)] hover:text-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                        >
                          TERMS
                        </a>
                      </div>

                      <div className="absolute top-[34px] left-[calc(50.00%_+_37px)] w-[22px] h-3 flex items-center justify-center font-www-vinylstatus-com-inter-medium font-[number:var(--www-vinylstatus-com-inter-medium-font-weight)] text-[#6f6f7b] text-[length:var(--www-vinylstatus-com-inter-medium-font-size)] text-center tracking-[var(--www-vinylstatus-com-inter-medium-letter-spacing)] leading-[var(--www-vinylstatus-com-inter-medium-line-height)] [font-style:var(--www-vinylstatus-com-inter-medium-font-style)]">
                        {" "}
                        and
                      </div>

                      <div className="inline-flex items-start justify-center absolute top-[34px] left-[calc(50.00%_+_59px)]">
                        <a
                          href="#"
                          className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-link-underline font-[number:var(--www-vinylstatus-com-semantic-link-underline-font-weight)] text-[#6f6f7b] text-[length:var(--www-vinylstatus-com-semantic-link-underline-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-link-underline-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-link-underline-line-height)] underline whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-link-underline-font-style)] hover:text-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
                        >
                          PRIVACY POLICY
                        </a>
                      </div>

                      <div className="absolute top-[34px] left-[calc(50.00%_+_137px)] w-[3px] h-3 font-www-vinylstatus-com-inter-medium font-[number:var(--www-vinylstatus-com-inter-medium-font-weight)] text-[#6f6f7b] text-[length:var(--www-vinylstatus-com-inter-medium-font-size)] text-center leading-[var(--www-vinylstatus-com-inter-medium-line-height)] flex items-center justify-center tracking-[var(--www-vinylstatus-com-inter-medium-letter-spacing)] [font-style:var(--www-vinylstatus-com-inter-medium-font-style)]">
                        .
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="inline-flex flex-col min-w-[523px] min-h-[400px] h-full items-start justify-center pt-[121.45px] pb-[122.21px] px-8 absolute top-0 left-[calc(50.00%_+_784px)] overflow-scroll"
                style={{
                  transform: `translateX(${-currentStep * 100}%)`,
                  transition: "transform 0.3s ease-in-out",
                }}
              >
                <div className="flex flex-col max-w-[600px] items-center gap-8 relative w-full flex-[0_0_auto]">
                  <div className="flex flex-col items-start gap-[20.8px] relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                      <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-[32px] text-center tracking-[0] leading-[35.2px]">
                        Thanks for signing up!
                      </h2>
                    </div>

                    <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                      <p className="[font-family:'Inter',Helvetica] font-normal text-black text-base leading-[17.6px] relative flex items-center justify-center self-stretch mt-[-1.00px] text-center tracking-[0]">
                        You&#39;ll receive deals via email and phone.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleContinueShopping}
                    className="flex max-w-[400px] w-[400px] min-h-[50px] items-center justify-center px-3 py-[16.5px] relative flex-[0_0_auto] bg-black rounded overflow-hidden shadow-[0px_10px_20px_-6px_#0000001f] hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-colors"
                  >
                    <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                      <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-white text-sm tracking-[0] leading-[normal]">
                        CONTINUE SHOPPING
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 px-0 py-8 relative self-stretch w-full flex-[0_0_auto] z-0">
          <a
            href="#"
            className="flex-col inline-flex items-start relative flex-[0_0_auto] hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#5256f1] transition-opacity"
            aria-label="Social media link 1"
          >
            <img
              className="relative w-6 h-6"
              alt="Social media icon"
              src="/img/component-1-119.svg"
            />
          </a>

          <a
            href="#"
            className="flex-col inline-flex items-start relative flex-[0_0_auto] hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#5256f1] transition-opacity"
            aria-label="Social media link 2"
          >
            <img
              className="relative w-6 h-6"
              alt="Social media icon"
              src="/img/component-1-120.svg"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};
