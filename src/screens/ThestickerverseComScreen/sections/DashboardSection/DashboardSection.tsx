import React, { useState } from "react";

const navigationItems = [
  {
    id: "dashboard",
    label: "DASHBOARD",
    icon: "/img/component-1-50.svg",
    isActive: true,
  },
  {
    id: "orders",
    label: "ORDERS",
    icon: "/img/component-1-54.svg",
    isActive: false,
  },
  {
    id: "reorder",
    label: "REORDER",
    icon: "/img/component-1-52.svg",
    isActive: false,
  },
  {
    id: "affiliate",
    label: "AFFILIATE",
    icon: "/img/component-1-53.svg",
    isActive: false,
  },
];

const dashboardStats = [
  {
    title: "All Orders",
    value: "0",
    description: "All time orders placed",
    icon: "/img/component-1-54.svg",
    valueColor: "text-neutral-950",
  },
  {
    title: "Completed Orders",
    value: "0",
    description: "Successfully delivered",
    icon: "/img/component-1-55.svg",
    valueColor: "text-[#00a63d]",
  },
  {
    title: "Pending Orders",
    value: "0",
    description: "Currently processing",
    icon: "/img/component-1-56.svg",
    valueColor: "text-[#d08700]",
  },
];

export const DashboardSection = (): JSX.Element => {
  const [activeNavItem, setActiveNavItem] = useState("dashboard");

  const handleNavItemClick = (itemId: string) => {
    setActiveNavItem(itemId);
  };

  const handleLogout = () => {
    // Handle logout functionality
    console.log("Logout clicked");
  };

  return (
    <section className="flex flex-col w-full h-full items-start absolute top-[195px] left-0">
      <div className="flex flex-col min-h-[815px] items-start pt-0 pb-[261px] px-[216.5px] relative self-stretch w-full flex-[0_0_auto] bg-[linear-gradient(165deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_50%,rgba(245,245,245,0.3)_100%)]">
        <div className="flex flex-col max-w-screen-xl items-start gap-8 px-4 py-6 relative w-full flex-[0_0_auto]">
          <header className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]">
            <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
              <div className="inline-flex items-center flex-col relative flex-[0_0_auto]">
                <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-500 text-3xl text-center tracking-[1.50px] leading-9 whitespace-nowrap">
                  MY ACCOUNT
                </h1>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="all-[unset] box-border inline-flex h-9 gap-2 px-[13px] py-[9px] relative flex-[0_0_auto] bg-white rounded-lg border border-solid border-[#ffc9c9] shadow-[0px_1px_2px_#0000000d] items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#ffc9c9] focus:ring-offset-2"
              aria-label="Log out of account"
            >
              <img
                className="relative w-4 h-4"
                alt=""
                src="/img/component-1-48.svg"
              />

              <span className="relative flex items-center justify-center w-fit mt-[-2.00px] [font-family:'Roboto',Helvetica] font-medium text-[#e7000a] text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
                Log out
              </span>
            </button>
          </header>

          <div className="flex items-start gap-8 relative self-stretch w-full flex-[0_0_auto]">
            <aside className="flex flex-col w-64 items-start relative self-stretch">
              <nav className="flex-col items-start px-px py-[25px] self-stretch w-full rounded-[14px] border-neutral-200 shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] flex relative flex-[0_0_auto] bg-white overflow-hidden border border-solid">
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex flex-col items-start pt-6 pb-[25px] px-6 relative self-stretch w-full flex-[0_0_auto] border-b [border-bottom-style:solid] border-neutral-200">
                    <div className="flex items-center gap-3 relative self-stretch w-full flex-[0_0_auto]">
                      <div className="flex w-10 h-10 items-center justify-center relative rounded-[16777200px] bg-[linear-gradient(145deg,rgba(249,120,5,0.2)_0%,rgba(81,86,241,0.2)_100%)]">
                        <img
                          className="relative w-5 h-5"
                          alt=""
                          src="/img/component-1-49.svg"
                        />
                      </div>

                      <div className="flex flex-col items-start relative flex-1 grow">
                        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                          <div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 text-sm tracking-[0] leading-5">
                            Stephen
                          </div>
                        </div>

                        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                          <div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-xs tracking-[0] leading-4">
                            #133727
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <ul
                    className="flex-col gap-1 pt-2 pb-3 px-2 flex items-start relative self-stretch w-full flex-[0_0_auto]"
                    role="list"
                  >
                    {navigationItems.map((item) => (
                      <li key={item.id} role="listitem">
                        <button
                          onClick={() => handleNavItemClick(item.id)}
                          className={`flex items-center gap-3 px-4 py-3 relative self-stretch w-full flex-[0_0_auto] rounded-[10px] hover:bg-[#f977041a] focus:outline-none focus:ring-2 focus:ring-[#f97805] focus:ring-offset-2 ${
                            activeNavItem === item.id ? "bg-[#f977041a]" : ""
                          }`}
                          aria-current={
                            activeNavItem === item.id ? "page" : undefined
                          }
                        >
                          <img
                            className="relative w-4 h-4"
                            alt=""
                            src={item.icon}
                          />

                          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                            <span
                              className={`w-fit font-medium text-sm leading-5 whitespace-nowrap relative flex items-center justify-center mt-[-1.00px] tracking-[0] ${
                                activeNavItem === item.id
                                  ? "[font-family:'Roboto',Helvetica] text-[#f97805]"
                                  : "font-www-vinylstatus-com-semantic-link-upper font-[number:var(--www-vinylstatus-com-semantic-link-upper-font-weight)] text-neutral-500 text-[length:var(--www-vinylstatus-com-semantic-link-upper-font-size)] tracking-[var(--www-vinylstatus-com-semantic-link-upper-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-link-upper-line-height)] [font-style:var(--www-vinylstatus-com-semantic-link-upper-font-style)]"
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            </aside>

            <main className="flex flex-col items-start relative flex-1 self-stretch grow">
              <div className="flex flex-col items-start gap-6 relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex items-start relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-lg tracking-[0] leading-7 whitespace-nowrap">
                    Hello Stephen (not Stephen?
                  </p>

                  <button
                    onClick={handleLogout}
                    className="all-[unset] box-border inline-flex relative flex-[0_0_auto] items-center justify-center hover:underline focus:outline-none focus:ring-2 focus:ring-[#f97805] focus:ring-offset-2"
                    aria-label="Log out if not Stephen"
                  >
                    <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#f97805] text-lg text-center tracking-[0] leading-7 whitespace-nowrap">
                      Log out
                    </span>
                  </button>

                  <span className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-lg tracking-[0] leading-7 whitespace-nowrap">
                    )
                  </span>
                </div>

                <div className="flex-col items-start px-[25px] py-[49px] self-stretch w-full rounded-[14px] border-neutral-200 shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a] flex relative flex-[0_0_auto] bg-white overflow-hidden border border-solid">
                  <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-transparent text-base tracking-[0] leading-[26px]">
                      <span className="text-neutral-500">
                        From your account dashboard you can view your{" "}
                      </span>

                      <span className="text-[#f97805]">recent orders</span>

                      <span className="text-neutral-500">.</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-6 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start self-stretch w-full flex-col relative flex-[0_0_auto]">
                      <h2 className="self-stretch [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-2xl leading-8 relative flex items-center justify-center mt-[-1.00px] tracking-[0]">
                        Dashboard
                      </h2>
                    </div>

                    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                      <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-base tracking-[0] leading-6">
                        Overview of your account activity
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start justify-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
                    {dashboardStats.map((stat, index) => (
                      <article
                        key={index}
                        className="flex flex-col w-[304px] items-start gap-6 px-px py-[25px] relative self-stretch bg-white rounded-[14px] overflow-hidden border border-solid border-neutral-200 shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]"
                      >
                        <header className="flex items-center justify-between pt-0 pb-2 px-6 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                            <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-500 text-sm tracking-[0] leading-5 whitespace-nowrap">
                              {stat.title}
                            </h3>
                          </div>

                          <img
                            className="relative w-4 h-4"
                            alt=""
                            src={stat.icon}
                          />
                        </header>

                        <div className="flex flex-col items-start px-6 py-0 relative self-stretch w-full flex-[0_0_auto]">
                          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                            <div
                              className={`self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-2xl leading-8 relative flex items-center justify-center tracking-[0] ${stat.valueColor}`}
                            >
                              {stat.value}
                            </div>
                          </div>

                          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                            <div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-xs tracking-[0] leading-4">
                              {stat.description}
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
};
