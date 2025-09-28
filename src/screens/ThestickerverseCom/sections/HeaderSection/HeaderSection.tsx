import React from "react";
import { Link } from "react-router-dom";

const navigationItems = [
  {
    label: "Social & Text Stickers",
    hasDropdown: true,
    link: "/thestickerverseu46comu47socialmediachoose",
  },
  {
    label: "Custom Stickers",
    hasDropdown: true,
    link: null,
  },
  {
    label: "T-Shirts",
    hasDropdown: false,
    link: null,
  },
  {
    label: "Sticker Library",
    hasDropdown: true,
    link: null,
  },
  {
    label: "Magnets",
    hasDropdown: false,
    link: "/stickerstore",
  },
  {
    label: "Deals",
    hasDropdown: true,
    link: null,
  },
  {
    label: "FAQ",
    hasDropdown: false,
    link: null,
  },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex flex-col w-[1713px] items-start px-[256.5px] py-5 relative flex-[0_0_auto] bg-transparent">
      <nav
        className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="inline-flex flex-col items-start pl-0 pr-10 py-0 relative flex-[0_0_auto]">
          <div className="relative w-[100px] h-[89.82px]" />
        </div>

        <div className="flex flex-col w-[910px] items-start pt-5 pb-0 px-0 relative">
          <ul
            className="flex items-start justify-center relative self-stretch w-full flex-[0_0_auto]"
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
                    <div
                      className={`flex items-center ${item.hasDropdown ? "gap-[2.84e-14px]" : ""} relative self-stretch w-full flex-[0_0_auto]`}
                    >
                      <div className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                        {item.link ? (
                          <Link
                            className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-base tracking-[0] leading-6 whitespace-nowrap flex items-center justify-center hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            to={item.link}
                            role="menuitem"
                            tabIndex={0}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <button
                            className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-base tracking-[0] leading-6 whitespace-nowrap flex items-center justify-center hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            role="menuitem"
                            tabIndex={0}
                            aria-haspopup={item.hasDropdown ? "true" : "false"}
                          >
                            {item.label}
                          </button>
                        )}
                      </div>

                      {item.hasDropdown && (
                        <img
                          className="relative w-4 h-4"
                          alt="Dropdown arrow"
                          src={`/img/component-1-${171 + index}.svg`}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col w-[150px] items-end pt-5 pb-0 px-0 relative">
          <div className="inline-flex items-center relative flex-[0_0_auto]">
            <button
              className="inline-flex flex-col items-start pl-2 pr-6 py-2 relative flex-[0_0_auto] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label="Search"
            >
              <img
                className="relative w-5 h-5"
                alt="Search"
                src="/img/component-1-115.svg"
              />
            </button>

            <Link
              className="inline-flex flex-col items-start p-2 relative flex-[0_0_auto] rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              to="/thestickerverseu46comu47dashboard"
              aria-label="Dashboard"
            >
              <div className="relative w-5 h-5">
                <img
                  className="absolute w-[50.00%] h-[25.00%] top-[58.33%] left-[25.00%]"
                  alt=""
                  src="/img/vector.svg"
                />

                <img
                  className="absolute w-[33.33%] h-[33.33%] top-[25.00%] left-[33.33%]"
                  alt=""
                  src="/img/vector-1.svg"
                />

                <img
                  className="absolute w-[83.33%] h-[83.33%] top-[8.33%] left-[8.33%] block"
                  alt=""
                  src="/img/vector-2.svg"
                />
              </div>
            </Link>

            <div
              className="flex flex-col w-[42px] h-[30px] items-start px-5 py-0 relative"
              role="separator"
              aria-orientation="vertical"
            >
              <div className="relative w-0.5 h-[30px] bg-[#99a1ae]" />
            </div>

            <button
              className="inline-flex flex-col items-start relative flex-[0_0_auto] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-1 rounded"
              aria-label="Shopping cart"
            >
              <img
                className="relative w-5 h-5"
                alt="Shopping cart"
                src="/img/component-1-117.svg"
              />

              <div className="flex w-5 h-5 items-center justify-center p-px absolute -top-3 -right-3 bg-[#f97805] rounded-[16777200px] overflow-hidden">
                <span className="relative flex items-center justify-center w-fit [font-family:'Roboto',Helvetica] font-medium text-[#f9f9f9] text-[10px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                  0
                </span>
              </div>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
