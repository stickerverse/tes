import React from "react";

const navigationItems = [
  {
    label: "Social & Text Stickers",
    hasDropdown: true,
    icon: "/img/component-1-122.svg",
  },
  {
    label: "Custom Stickers",
    hasDropdown: true,
    icon: "/img/component-1-123.svg",
  },
  { label: "T-Shirts", hasDropdown: false },
  {
    label: "Sticker Library",
    hasDropdown: true,
    icon: "/img/component-1-124.svg",
  },
  { label: "Magnets", hasDropdown: false },
  { label: "Deals", hasDropdown: true, icon: "/img/component-1-125.svg" },
  { label: "FAQ", hasDropdown: false },
];

const actionIcons = [
  { src: "/img/component-1-126.svg", alt: "Search", padding: "pl-2 pr-6 py-2" },
  {
    src: "/img/component-1-127.svg",
    alt: "User",
    padding: "p-2",
    rounded: true,
  },
  {
    src: "/img/component-1-128.svg",
    alt: "Cart",
    hasNotification: true,
    notificationCount: "0",
  },
];

export const NavigationBarSection = (): JSX.Element => {
  return (
    <header className="flex flex-col w-[1713px] items-start px-[256.5px] py-5 relative flex-[0_0_auto] bg-white">
      <nav
        className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="inline-flex flex-col items-start pl-0 pr-10 py-0 relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="flex w-[184px] items-center justify-center relative flex-[0_0_auto] bg-[url(/img/container-2.png)] bg-cover bg-[50%_50%]">
              <div className="flex flex-col w-[180px] items-start relative">
                <div className="relative self-stretch w-full h-[36.55px]" />
              </div>
            </div>
          </div>
        </div>

        <div className="w-[910px] pt-5 pb-0 px-0 ml-[-42px] flex flex-col items-start relative">
          <ul
            className="justify-center flex items-start relative self-stretch w-full flex-[0_0_auto]"
            role="menubar"
          >
            {navigationItems.map((item, index) => (
              <li
                key={index}
                className="inline-flex flex-col items-start px-2.5 py-0 relative self-stretch flex-[0_0_auto]"
                role="none"
              >
                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-center gap-[2.84e-14px] relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                        <a
                          href="#"
                          className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-base leading-6 flex items-center justify-center tracking-[0] whitespace-nowrap hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                          role="menuitem"
                          tabIndex={0}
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
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col w-[150px] items-end pt-5 pb-0 px-0 relative ml-[-42px]">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            {actionIcons.map((icon, index) => (
              <div
                key={index}
                className={`inline-flex flex-col items-start ${icon.padding || ""} relative flex-[0_0_auto] ${icon.rounded ? "rounded-lg" : ""}`}
              >
                <button
                  type="button"
                  className="relative w-5 h-5 hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-label={icon.alt}
                >
                  <img
                    className="relative w-5 h-5"
                    alt={icon.alt}
                    src={icon.src}
                  />

                  {icon.hasNotification && (
                    <div className="flex w-5 h-5 items-center justify-center p-px absolute -top-3 -right-3 bg-[#f97805] rounded-[16777200px] overflow-hidden">
                      <span className="relative flex items-center justify-center w-fit [font-family:'Roboto',Helvetica] font-medium text-[#f9f9f9] text-[10px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                        {icon.notificationCount}
                      </span>
                    </div>
                  )}
                </button>
              </div>
            ))}

            <div className="flex flex-col w-[42px] h-[30px] items-start px-5 py-0 relative">
              <div
                className="relative w-0.5 h-[30px] bg-[#99a1ae]"
                role="separator"
                aria-orientation="vertical"
              />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
