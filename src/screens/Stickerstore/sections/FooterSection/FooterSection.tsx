import React from "react";

export const FooterSection = (): JSX.Element => {
  const navigationLinks = [
    "Shop",
    "Fan Art",
    "New Works",
    "Blog",
    "Login",
    "Signup",
    "Bulk orders",
  ];

  const aboutLinks = ["About Us", "Sell your art"];

  const supportLinks = [
    "Delivery",
    "Returns",
    "Help Center",
    "Product Safety",
    "Copyright",
    "Contact Us",
  ];

  const socialLinks = [
    { name: "Instagram", icon: "/img/component-1-129.svg" },
    { name: "Facebook", icon: "/img/component-1-130.svg" },
    { name: "Twitter", icon: "/img/component-1-131.svg" },
    { name: "Tumblr", icon: "/img/component-1-132.svg" },
    { name: "Pinterest", icon: "/img/component-1-133.svg" },
  ];

  const legalLinks = [
    "User Agreement",
    "Privacy Policy",
    "Do not sell my personal information",
    "Cookie Policy",
  ];

  return (
    <footer className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto] bg-[#07002f]">
      <div className="inline-flex gap-2.5 flex-[0_0_auto] flex-col items-start relative">
        <div className="flex max-w-[1180px] w-[1180px] items-start justify-center px-6 py-8 relative flex-[0_0_auto]">
          <nav
            className="flex flex-col w-[227px] items-start gap-[9px] pt-0 pb-2 px-0 relative"
            aria-label="Main navigation"
          >
            {navigationLinks.map((link, index) => (
              <div
                key={index}
                className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]"
              >
                <a
                  href="#"
                  className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#07002f]"
                >
                  {link}
                </a>
              </div>
            ))}
          </nav>

          <nav
            className="flex flex-col w-[291px] items-start pl-0 pr-8 py-0 relative"
            aria-label="About navigation"
          >
            <div className="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
              {aboutLinks.map((link, index) => (
                <div
                  key={index}
                  className="flex flex-col w-[227px] items-start relative flex-[0_0_auto]"
                >
                  <a
                    href="#"
                    className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#07002f]"
                  >
                    {link}
                  </a>
                </div>
              ))}
            </div>
          </nav>

          <nav
            className="flex flex-col w-[291px] items-start pl-0 pr-8 py-0 relative"
            aria-label="Support navigation"
          >
            <div className="flex flex-col h-[249px] items-start gap-3.5 pt-0 pb-4 px-0 relative self-stretch w-full">
              {supportLinks.map((link, index) => (
                <div
                  key={index}
                  className="flex flex-col w-[227px] items-start relative flex-[0_0_auto]"
                >
                  <a
                    href="#"
                    className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#07002f]"
                  >
                    {link}
                  </a>
                </div>
              ))}
            </div>
          </nav>

          <div className="flex flex-col w-[291px] items-start pl-0 pr-8 py-0 relative">
            <div className="relative self-stretch w-full h-[211.95px]">
              <div className="flex flex-col max-w-[227px] w-[calc(100%_-_32px)] items-start absolute top-[26px] left-0">
                <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-semantic-heading-6 font-[number:var(--www-redbubble-com-semantic-heading-6-font-weight)] text-white text-[length:var(--www-redbubble-com-semantic-heading-6-font-size)] tracking-[var(--www-redbubble-com-semantic-heading-6-letter-spacing)] leading-[var(--www-redbubble-com-semantic-heading-6-line-height)] whitespace-nowrap [font-style:var(--www-redbubble-com-semantic-heading-6-font-style)]">
                  Social
                </h3>
              </div>

              <nav aria-label="Social media links">
                {socialLinks.map((social, index) => (
                  <div
                    key={index}
                    className={`absolute w-[calc(100%_-_32px)] left-0 h-[27px] flex gap-3`}
                    style={{ top: `${64 + index * 35}px` }}
                  >
                    <img
                      className="mt-[2.8px] w-6 h-6"
                      alt={`${social.name} icon`}
                      src={social.icon}
                    />
                    <a
                      href="#"
                      className="h-[26px] [font-family:'Roboto',Helvetica] font-normal text-white text-base leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#07002f]"
                      aria-label={`Visit our ${social.name} page`}
                    >
                      {social.name}
                    </a>
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-[1713px] items-start px-[266.5px] py-0.5 relative flex-[0_0_auto] border-t-2 [border-top-style:solid] border-b-2 [border-bottom-style:solid] border-[#40354e]">
        <div className="flex flex-col max-w-[1180px] items-start gap-4 px-6 py-8 relative w-full flex-[0_0_auto]">
          <div className="flex flex-col w-[194px] items-start px-0 py-1 relative flex-[0_0_auto]">
            <img
              className="relative max-w-[150px] w-[150px] h-[30px] bg-[url(/img/link.png)] bg-cover bg-[50%_50%]"
              alt="The Stickerverse logo"
              role="img"
            />
          </div>

          <nav
            className="inline-flex flex-wrap items-start gap-[0px_0px] relative flex-[0_0_auto]"
            aria-label="Legal links"
          >
            {legalLinks.map((link, index) => (
              <div
                key={index}
                className={`${index < legalLinks.length - 1 ? "pl-0 pr-4" : "inline-flex flex-col items-start px-0"} py-1 inline-flex flex-col items-start relative flex-[0_0_auto]`}
              >
                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <a
                    href="#"
                    className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#9695a8] text-sm leading-6 flex items-center justify-center tracking-[0] whitespace-nowrap hover:underline focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#07002f]"
                  >
                    {link}
                  </a>
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className="flex flex-wrap w-[1180px] items-center justify-center gap-[0px_0px] pt-4 pb-0 px-0 relative flex-[0_0_auto]">
        <div className="pl-0 pr-4 py-4 inline-flex flex-col items-start relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="inline-flex flex-col max-h-10 items-start relative flex-[0_0_auto]">
              <div className="flex flex-col w-[119.64px] h-[39.99px] items-center justify-center relative overflow-hidden">
                <div className="relative w-[119.64px] h-[39.99px] bg-[url(/img/vector-21.svg)] bg-[100%_100%]">
                  <img
                    className="absolute w-[98.54%] h-[95.63%] top-[2.19%] left-0"
                    alt="App Store download"
                    src="/img/vector-22.svg"
                  />
                  <img
                    className="absolute w-[83.16%] h-[62.64%] top-[21.09%] left-[8.33%]"
                    alt="App Store logo"
                    src="/img/group-2.png"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="inline-flex flex-col items-start px-0 py-4 relative flex-[0_0_auto]">
          <div className="inline-flex items-start relative flex-[0_0_auto]">
            <img
              className="relative w-[134.28px] max-h-10 h-10 bg-[url(/img/get-it-on-google-play.png)] bg-cover bg-[50%_50%]"
              alt="Get it on Google Play"
              role="img"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap w-[1132px] items-center justify-center gap-[0px_0px] pt-10 pb-0 px-0 relative flex-[0_0_auto]">
        <div className="inline-flex flex-col min-w-[191.33px] items-start pt-[10.5px] pb-[7.5px] px-0 relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-semantic-item font-[number:var(--www-redbubble-com-semantic-item-font-weight)] text-[#9695a8] text-[length:var(--www-redbubble-com-semantic-item-font-size)] tracking-[var(--www-redbubble-com-semantic-item-letter-spacing)] leading-[var(--www-redbubble-com-semantic-item-line-height)] whitespace-nowrap [font-style:var(--www-redbubble-com-semantic-item-font-style)]">
            © The Stickerverse. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
