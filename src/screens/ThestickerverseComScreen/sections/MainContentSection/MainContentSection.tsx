import React from "react";

const navigationItems = [
  {
    label: "Social & Text Stickers",
    hasDropdown: true,
    icon: "/img/component-1-59.svg",
  },
  {
    label: "Custom Stickers",
    hasDropdown: true,
    icon: "/img/component-1-59.svg",
  },
  { label: "T-Shirts", hasDropdown: false, icon: null },
  {
    label: "Sticker Library",
    hasDropdown: true,
    icon: "/img/component-1-59.svg",
  },
  { label: "Magnets", hasDropdown: false, icon: null },
  { label: "Deals", hasDropdown: true, icon: "/img/component-1-60.svg" },
  { label: "FAQ", hasDropdown: false, icon: null },
];

const actionIcons = [
  { icon: "/img/component-1-115.svg", alt: "Search" },
  { icon: "/img/component-1-116.svg", alt: "User account" },
  {
    icon: "/img/component-1-117.svg",
    alt: "Shopping cart",
    hasNotification: true,
  },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <header className="flex flex-col w-full items-start px-[256.5px] py-5 absolute top-[65px] left-0 bg-transparent">
      <nav
        className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="inline-flex flex-col items-start pl-0 pr-10 py-0 relative flex-[0_0_auto]">
          <div
            className="relative max-w-[100px] w-[100px] h-[89.82px] bg-[url(/img/brand-logo-4.png)] bg-cover bg-[50%_50%]"
            role="img"
            aria-label="Brand logo"
          />
        </div>

        <div className="flex flex-col w-[910px] items-start pt-5 pb-0 px-0 relative">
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
                  <div
                    className={`flex items-center ${item.hasDropdown ? "gap-[2.84e-14px]" : ""} relative self-stretch w-full flex-[0_0_auto]`}
                  >
                    <div className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                      <button
                        className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-base tracking-[0] leading-6 whitespace-nowrap hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        role="menuitem"
                        aria-haspopup={item.hasDropdown ? "true" : "false"}
                        aria-expanded="false"
                      >
                        {item.label}
                      </button>
                    </div>

                    {item.hasDropdown && item.icon && (
                      <img
                        className="relative w-4 h-4"
                        alt="Dropdown indicator"
                        src={item.icon}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col w-[150px] items-end pt-5 pb-0 px-0 relative">
          <div
            className="inline-flex items-center relative flex-[0_0_auto]"
            role="toolbar"
            aria-label="User actions"
          >
            {actionIcons.map((action, index) => (
              <div
                key={index}
                className={`inline-flex flex-col items-start ${index === 0 ? "pl-2 pr-6" : "p-2"} py-2 relative flex-[0_0_auto] ${index === 1 ? "rounded-lg" : ""}`}
              >
                <button
                  className="relative w-5 h-5 hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-label={action.alt}
                >
                  <img
                    className="relative w-5 h-5"
                    alt={action.alt}
                    src={action.icon}
                  />

                  {action.hasNotification && (
                    <div
                      className="flex w-5 h-5 items-center justify-center p-px absolute -top-3 -right-3 bg-[#f97805] rounded-[16777200px] overflow-hidden"
                      aria-label="1 item in cart"
                    >
                      <span className="w-fit font-www-vinylstatus-com-roboto-medium font-[number:var(--www-vinylstatus-com-roboto-medium-font-weight)] text-[#f9f9f9] text-[length:var(--www-vinylstatus-com-roboto-medium-font-size)] text-center leading-[var(--www-vinylstatus-com-roboto-medium-line-height)] whitespace-nowrap relative flex items-center justify-center tracking-[var(--www-vinylstatus-com-roboto-medium-letter-spacing)] [font-style:var(--www-vinylstatus-com-roboto-medium-font-style)]">
                        1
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
