import React from "react";

const navigationItems = [
  {
    label: "Social & Text Stickers",
    hasDropdown: true,
    isActive: true,
    icon: "/img/component-1-111.svg",
  },
  {
    label: "Custom Stickers",
    hasDropdown: true,
    isActive: false,
    icon: "/img/component-1-112.svg",
  },
  {
    label: "T-Shirts",
    hasDropdown: false,
    isActive: false,
    icon: null,
  },
  {
    label: "Sticker Library",
    hasDropdown: true,
    isActive: false,
    icon: "/img/component-1-113.svg",
  },
  {
    label: "Magnets",
    hasDropdown: false,
    isActive: false,
    icon: null,
  },
  {
    label: "Deals",
    hasDropdown: true,
    isActive: false,
    icon: "/img/component-1-114.svg",
  },
  {
    label: "FAQ",
    hasDropdown: false,
    isActive: false,
    icon: null,
  },
];

const headerIcons = [
  {
    src: "/img/component-1-115.svg",
    alt: "Search",
    hasNotification: false,
  },
  {
    src: "/img/component-1-116.svg",
    alt: "User Account",
    hasNotification: false,
  },
  {
    src: "/img/component-1-117.svg",
    alt: "Shopping Cart",
    hasNotification: true,
    notificationCount: "0",
  },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex flex-col w-full items-start px-[256.5px] py-5 absolute top-[65px] left-0 bg-transparent">
      <nav
        className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="inline-flex flex-col items-start pl-0 pr-10 py-0 relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <img
              className="relative max-w-[100px] w-[100px] h-[89.82px] bg-cover bg-[50%_50%]"
              src="/img/brand-logo-4.png"
              alt="Brand Logo"
            />
          </div>
        </div>

        <div className="flex flex-col w-[910px] items-start pt-5 pb-0 px-0 relative">
          <div className="flex items-start justify-center pl-[5.82px] pr-[15.82px] py-0 relative self-stretch w-full flex-[0_0_auto]">
            {navigationItems.map((item, index) => (
              <div
                key={index}
                className={`inline-flex flex-col items-start ${
                  index === 0
                    ? "pl-0 pr-2.5 py-0 relative self-stretch flex-[0_0_auto] ml-[-9.99px]"
                    : index === navigationItems.length - 1
                      ? "px-2.5 py-0 relative self-stretch flex-[0_0_auto] mr-[-9.99px]"
                      : "px-2.5 py-0 relative self-stretch flex-[0_0_auto]"
                }`}
              >
                <div
                  className={`inline-flex flex-col items-start relative flex-[0_0_auto] ${item.isActive ? "items-end" : ""}`}
                >
                  <div
                    className={`flex flex-col ${item.isActive ? "w-[198.53px]" : ""} items-start relative flex-[0_0_auto]`}
                  >
                    <div className="flex items-center gap-[2.84e-14px] relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                        <a
                          href="#"
                          className={`relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold ${
                            item.isActive ? "text-[#f97805]" : "text-black"
                          } text-base leading-6 whitespace-nowrap flex items-center justify-center tracking-[0] hover:text-[#f97805] transition-colors duration-200`}
                          aria-current={item.isActive ? "page" : undefined}
                        >
                          {item.label}
                        </a>
                      </div>

                      {item.hasDropdown && (
                        <img
                          className="relative w-4 h-4"
                          alt="Dropdown indicator"
                          src={item.icon}
                        />
                      )}
                    </div>
                  </div>

                  {item.isActive && (
                    <div className="flex flex-col h-[11px] items-start pt-2 pb-0 px-0 relative self-stretch w-full">
                      <div className="relative w-[238.53px] h-[3px] bg-[#f97805]" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col w-[150px] items-end pt-5 pb-0 px-0 relative">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            {headerIcons.map((icon, index) => (
              <React.Fragment key={index}>
                <div
                  className={`${
                    index === 0
                      ? "inline-flex flex-col items-start pl-2 pr-6 py-2 relative flex-[0_0_auto]"
                      : index === 1
                        ? "flex-col p-2 rounded-lg inline-flex items-start relative flex-[0_0_auto]"
                        : "inline-flex flex-col items-start relative flex-[0_0_auto]"
                  }`}
                >
                  <button
                    className="relative w-5 h-5 hover:opacity-70 transition-opacity duration-200"
                    aria-label={icon.alt}
                  >
                    <img
                      className="relative w-5 h-5"
                      alt={icon.alt}
                      src={icon.src}
                    />

                    {icon.hasNotification && (
                      <div className="flex w-5 h-5 items-center justify-center p-px absolute -top-3 -right-3 bg-[#f97805] rounded-[16777200px] overflow-hidden">
                        <span className="text-[#f9f9f9] text-[length:var(--www-vinylstatus-com-roboto-medium-font-size)] leading-[var(--www-vinylstatus-com-roboto-medium-line-height)] relative flex items-center justify-center w-fit font-www-vinylstatus-com-roboto-medium font-[number:var(--www-vinylstatus-com-roboto-medium-font-weight)] text-center tracking-[var(--www-vinylstatus-com-roboto-medium-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-roboto-medium-font-style)]">
                          {icon.notificationCount}
                        </span>
                      </div>
                    )}
                  </button>
                </div>

                {index === 1 && (
                  <div className="flex flex-col w-[42px] h-[30px] items-start px-5 py-0 relative">
                    <div className="relative w-0.5 h-[30px] bg-[#99a1ae]" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};
