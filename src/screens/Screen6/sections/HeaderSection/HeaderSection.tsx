import React from "react";

const navigationItems = [
  {
    label: "Social & Text Stickers",
    hasDropdown: true,
    icon: "/img/component-1-138.svg",
  },
  {
    label: "Custom Stickers",
    hasDropdown: true,
    icon: "/img/component-1-172.svg",
  },
  {
    label: "T-Shirts",
    hasDropdown: false,
  },
  {
    label: "Sticker Library",
    hasDropdown: true,
    icon: "/img/component-1-140.svg",
  },
  {
    label: "Magnets",
    hasDropdown: false,
  },
  {
    label: "Deals",
    hasDropdown: true,
    icon: "/img/component-1-141.svg",
  },
  {
    label: "FAQ",
    hasDropdown: false,
  },
];

const headerActions = [
  { icon: "/img/component-1-142.svg", type: "search" },
  { icon: "/img/component-1-143.svg", type: "user" },
  { icon: "/img/component-1-144.svg", type: "cart", badge: "0" },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex flex-col w-full items-start px-[256.5px] py-5 absolute top-[65px] left-0 bg-transparent">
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
          <div className="flex items-start justify-center relative self-stretch w-full flex-[0_0_auto]">
            {navigationItems.map((item, index) => (
              <div
                key={index}
                className="inline-flex flex-col items-start px-2.5 py-0 relative self-stretch flex-[0_0_auto]"
              >
                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-center gap-[2.84e-14px] relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                        <a
                          href="#"
                          className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-base tracking-[0] leading-6 whitespace-nowrap flex items-center justify-center hover:text-gray-700 transition-colors"
                        >
                          {item.label}
                        </a>
                      </div>

                      {item.hasDropdown && (
                        <img
                          className="relative w-4 h-4"
                          alt="Dropdown arrow"
                          src={item.icon}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </nav>

        <div className="flex flex-col w-[150px] items-end pt-5 pb-0 px-0 relative">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            {headerActions.map((action, index) => (
              <React.Fragment key={index}>
                {action.type === "search" && (
                  <button
                    className="inline-flex flex-col items-start pl-2 pr-6 py-2 relative flex-[0_0_auto] hover:bg-gray-100 rounded transition-colors"
                    aria-label="Search"
                  >
                    <img
                      className="relative w-5 h-5"
                      alt="Search"
                      src={action.icon}
                    />
                  </button>
                )}

                {action.type === "user" && (
                  <button
                    className="flex-col p-2 rounded-lg inline-flex items-start relative flex-[0_0_auto] hover:bg-gray-100 transition-colors"
                    aria-label="User account"
                  >
                    <img
                      className="relative w-5 h-5"
                      alt="User account"
                      src={action.icon}
                    />
                  </button>
                )}

                {action.type === "cart" && (
                  <>
                    <div className="flex flex-col w-[42px] h-[30px] items-start px-5 py-0 relative">
                      <div className="relative w-0.5 h-[30px] bg-[#99a1ae]" />
                    </div>

                    <button
                      className="inline-flex flex-col items-start relative flex-[0_0_auto] hover:opacity-80 transition-opacity"
                      aria-label={`Shopping cart with ${action.badge} items`}
                    >
                      <img
                        className="relative w-5 h-5"
                        alt="Shopping cart"
                        src={action.icon}
                      />

                      <div className="flex w-5 h-5 items-center justify-center p-px absolute -top-3 -right-3 bg-[#f97805] rounded-[16777200px] overflow-hidden">
                        <span className="relative w-fit font-www-vinylstatus-com-roboto-medium font-[number:var(--www-vinylstatus-com-roboto-medium-font-weight)] text-[#fbfbfb] text-[length:var(--www-vinylstatus-com-roboto-medium-font-size)] text-center leading-[var(--www-vinylstatus-com-roboto-medium-line-height)] flex items-center justify-center tracking-[var(--www-vinylstatus-com-roboto-medium-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-roboto-medium-font-style)]">
                          {action.badge}
                        </span>
                      </div>
                    </button>
                  </>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
