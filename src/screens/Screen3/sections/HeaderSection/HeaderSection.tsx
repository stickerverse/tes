import React from "react";

const navigationItems = [
  {
    label: "Social & Text Stickers",
    hasDropdown: true,
    icon: "/img/component-1-77.svg",
    isActive: false,
  },
  {
    label: "Custom Stickers",
    hasDropdown: true,
    icon: "/img/component-1-78.svg",
    isActive: true,
  },
  {
    label: "T-Shirts",
    hasDropdown: false,
    isActive: false,
  },
  {
    label: "Sticker Library",
    hasDropdown: true,
    icon: "/img/component-1-79.svg",
    isActive: false,
  },
  {
    label: "Magnets",
    hasDropdown: false,
    isActive: false,
  },
  {
    label: "Deals",
    hasDropdown: true,
    icon: "/img/component-1-80.svg",
    isActive: false,
  },
  {
    label: "FAQ",
    hasDropdown: false,
    isActive: false,
  },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex flex-col w-[1713px] items-start px-[256.5px] py-5 relative flex-[0_0_auto] bg-transparent">
      <div className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]">
        <div className="inline-flex flex-col items-start pl-0 pr-10 py-0 relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="relative max-w-[100px] w-[100px] h-[89.82px] bg-[url(/img/brand-logo-4.png)] bg-cover bg-[50%_50%]" />
          </div>
        </div>

        <nav
          className="flex flex-col w-[910px] items-start pt-5 pb-0 px-0 relative"
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="relative self-stretch w-full h-[35px]">
            {navigationItems.map((item, index) => {
              const leftPosition =
                index === 0
                  ? "calc(50.00% - 439px)"
                  : index === 1
                    ? "calc(50.00% - 231px)"
                    : index === 2
                      ? "calc(50.00% - 44px)"
                      : index === 3
                        ? "calc(50.00% + 45px)"
                        : index === 4
                          ? "calc(50.00% + 209px)"
                          : index === 5
                            ? "calc(50.00% + 301px)"
                            : "calc(50.00% + 387px)";

              return (
                <div
                  key={item.label}
                  className="inline-flex flex-col h-full items-start px-2.5 py-0 absolute top-0"
                  style={{ left: leftPosition }}
                >
                  <div
                    className={`inline-flex flex-col ${item.isActive ? "items-end" : "items-start"} relative flex-[0_0_auto]`}
                  >
                    <div
                      className={`${item.isActive ? "w-[156.98px]" : "self-stretch w-full"} flex flex-col items-start relative flex-[0_0_auto]`}
                    >
                      <div className="flex items-center gap-[2.84e-14px] relative self-stretch w-full flex-[0_0_auto]">
                        <div className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                          <a
                            href="#"
                            className={`relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold ${item.isActive ? "text-[#f97805]" : "text-black"} text-base leading-6 whitespace-nowrap flex items-center justify-center tracking-[0] hover:text-[#f97805] transition-colors duration-200`}
                          >
                            {item.label}
                          </a>
                        </div>

                        {item.hasDropdown && (
                          <img
                            className="relative w-4 h-4"
                            alt={`${item.label} dropdown`}
                            src={item.icon}
                          />
                        )}
                      </div>
                    </div>

                    {item.isActive && (
                      <div className="flex flex-col h-[11px] items-start pt-2 pb-0 px-0 relative self-stretch w-full">
                        <div className="relative w-[196.98px] h-[3px] bg-[#f97805]" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </nav>

        <div className="flex flex-col w-[150px] items-end pt-5 pb-0 px-0 relative">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <button
              className="inline-flex flex-col items-start pl-2 pr-6 py-2 relative flex-[0_0_auto] hover:bg-gray-100 rounded transition-colors duration-200"
              aria-label="Search"
            >
              <img
                className="relative w-5 h-5"
                alt="Search"
                src="/img/component-1-175.svg"
              />
            </button>

            <button
              className="inline-flex flex-col items-start p-2 relative flex-[0_0_auto] rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="User account"
            >
              <img
                className="relative w-5 h-5"
                alt="User account"
                src="/img/component-1-176.svg"
              />
            </button>

            <div className="flex flex-col w-[42px] h-[30px] items-start px-5 py-0 relative">
              <div className="relative w-0.5 h-[30px] bg-[#99a1ae]" />
            </div>

            <button
              className="inline-flex flex-col items-start relative flex-[0_0_auto] hover:bg-gray-100 rounded p-1 transition-colors duration-200"
              aria-label="Shopping cart (0 items)"
            >
              <img
                className="relative w-5 h-5"
                alt="Shopping cart"
                src="/img/component-1-177.svg"
              />

              <div className="flex w-5 h-5 items-center justify-center p-px absolute -top-3 -right-3 bg-[#f97805] rounded-[16777200px] overflow-hidden">
                <span className="w-fit font-www-vinylstatus-com-roboto-medium font-[number:var(--www-vinylstatus-com-roboto-medium-font-weight)] text-[#f9f9f9] text-[length:var(--www-vinylstatus-com-roboto-medium-font-size)] leading-[var(--www-vinylstatus-com-roboto-medium-line-height)] whitespace-nowrap relative flex items-center justify-center text-center tracking-[var(--www-vinylstatus-com-roboto-medium-letter-spacing)] [font-style:var(--www-vinylstatus-com-roboto-medium-font-style)]">
                  0
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
