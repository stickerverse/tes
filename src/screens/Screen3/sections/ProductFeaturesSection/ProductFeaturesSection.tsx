import React from "react";
import { Link } from "react-router-dom";

const stickerProducts = [
  {
    id: 1,
    title: "Custom social media stickers",
    images: [
      {
        src: "/img/group-1.png",
        alt: "Group",
        className: "absolute w-[85.21%] h-[75.57%] top-[15.31%] left-[9.43%]",
      },
      {
        src: "/img/rectangle-2.png",
        alt: "Rectangle",
        className: "w-[100.54%] h-[101.48%] absolute top-0 left-0",
      },
      {
        src: "/img/rectangle-3.png",
        alt: "Rectangle",
        className: "w-[80.43%] h-[88.01%] absolute top-0 left-0",
      },
    ],
    hasComplexLayout: true,
    link: null,
  },
  {
    id: 2,
    title: "Custom text vinyl lettering",
    images: [
      {
        src: "/img/component-1-84.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 3,
    title: "Custom printed die cut stickers",
    images: [
      {
        src: "/img/component-1-85.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: "/thestickerverseu46comu47diecut",
  },
  {
    id: 4,
    title: "Custom printed circle stickers",
    images: [
      {
        src: "/img/component-1-86.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 5,
    title: "Custom printed rectangle stickers",
    images: [
      {
        src: "/img/component-1-87.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 6,
    title: "Custom printed square stickers",
    images: [
      {
        src: "/img/component-1-88.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 7,
    title: "Custom printed oval stickers",
    images: [
      {
        src: "/img/component-1-89.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 8,
    title: "Custom printed bumper stickers",
    images: [
      {
        src: "/img/component-1-90.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 9,
    title: "Custom printed rounded corner stickers",
    images: [
      {
        src: "/img/component-1-91.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
    hasMultilineTitle: true,
  },
  {
    id: 10,
    title: "Custom printed kiss cut stickers",
    images: [
      {
        src: "/img/component-1-92.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 11,
    title: "Custom printed clear stickers",
    images: [
      {
        src: "/img/component-1-93.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 12,
    title: "Custom printed holographic stickers",
    images: [
      {
        src: "/img/component-1-94.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 13,
    title: "Custom printed sticker sheets",
    images: [
      {
        src: "/img/component-1-95.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
  {
    id: 14,
    title: "Custom UV DTF Transfer Stickers",
    images: [
      {
        src: "/img/component-1-96.svg",
        alt: "Component",
        className: "relative w-40 h-40",
      },
    ],
    hasComplexLayout: false,
    link: null,
  },
];

const processSteps = [
  {
    id: 1,
    step: "1",
    title: "Proof Approved",
    image: "/img/proof-approved.png",
  },
  {
    id: 2,
    step: "2",
    title: "Production",
    image: "/img/production.png",
  },
  {
    id: 3,
    step: "3",
    title: "Shipped",
    image: "/img/shipped.png",
  },
];

const productFeatures = [
  {
    id: 1,
    title: "Custom Die-Cut Stickers",
    icon: "/img/component-1-99.svg",
  },
  {
    id: 2,
    title: "Weatherproof Outdoor Stickers",
    icon: "/img/component-1-98.svg",
  },
  {
    id: 3,
    title: "Customizable Text and Social Media Stickers",
    icon: "/img/component-1-99.svg",
  },
];

const vinylStatusFeatures = [
  {
    id: 1,
    text: "Made in the USA",
    boldText: "USA",
  },
  {
    id: 2,
    text: "Fast Turnaround on ALL Orders",
    boldText: "Fast Turnaround",
  },
  {
    id: 3,
    text: "Free Shipping on Orders $50+",
    boldText: "Free",
  },
];

const getGridPosition = (index: number) => {
  const positions = [
    { top: "0", left: "2.33%" },
    { top: "0", left: "35.00%" },
    { top: "0", left: "67.67%" },
    { top: "302px", left: "2.33%" },
    { top: "302px", left: "35.00%" },
    { top: "302px", left: "67.67%" },
    { top: "604px", left: "2.33%" },
    { top: "604px", left: "35.00%" },
    { top: "604px", left: "67.67%" },
    { top: "934px", left: "2.33%" },
    { top: "934px", left: "35.00%" },
    { top: "934px", left: "67.67%" },
    { top: "1236px", left: "18.67%" },
    { top: "1236px", left: "51.33%" },
  ];
  return positions[index] || { top: "0", left: "0" };
};

const getHeightClass = (index: number) => {
  if (index >= 6 && index <= 8) return "h-[calc(100%_-_1208px)]";
  if (index >= 9) return "h-[calc(100%_-_1236px)]";
  return "h-[calc(100%_-_1236px)]";
};

export const ProductFeaturesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col max-w-screen-xl w-[1280px] items-start gap-12 px-10 py-0 relative flex-[0_0_auto]">
      <header className="flex flex-col items-center gap-5 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex items-center self-stretch w-full flex-col relative flex-[0_0_auto]">
          <h1 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
            Customize Your Stickers &amp; Decals
          </h1>
        </div>

        <div className="flex flex-col w-[600px] items-center relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
            Our vinyl products are crafted with precision and attention to
            detail, ensuring durability and
            <br />
            vibrant colors that stand the test of time.
          </p>
        </div>
      </header>

      <div className="relative self-stretch w-full h-[1506px]">
        {stickerProducts.map((product, index) => {
          const position = getGridPosition(index);
          const heightClass = getHeightClass(index);

          return (
            <article
              key={product.id}
              className={`flex flex-col w-[30.00%] ${heightClass} items-start justify-center absolute`}
              style={{ top: position.top, left: position.left }}
            >
              <div className="flex flex-col items-center gap-[5.68e-14px] p-[25px] relative flex-1 self-stretch w-full grow bg-white rounded-[14px] overflow-hidden border border-solid border shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
                {product.link ? (
                  <Link
                    className="flex flex-col w-40 h-[184px] items-start pt-0 pb-6 px-0 relative z-[1]"
                    to={product.link}
                    aria-label={`View ${product.title}`}
                  >
                    <div className="relative w-40 h-40">
                      <div className="flex-col max-w-[1728px] w-full h-full items-start flex relative">
                        <div className="flex flex-col w-40 h-40 items-center justify-center relative">
                          {product.hasComplexLayout ? (
                            <div className="relative w-40 h-[159.21px] overflow-hidden">
                              {product.images.map((image, imgIndex) => (
                                <img
                                  key={imgIndex}
                                  className={image.className}
                                  alt={image.alt}
                                  src={image.src}
                                />
                              ))}
                            </div>
                          ) : (
                            product.images.map((image, imgIndex) => (
                              <img
                                key={imgIndex}
                                className={image.className}
                                alt={image.alt}
                                src={image.src}
                              />
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="flex flex-col w-40 h-[184px] items-start pt-0 pb-6 px-0 relative z-[1]">
                    <div className="relative w-40 h-40">
                      <div className="flex-col max-w-[1728px] w-full h-full items-start flex relative">
                        <div className="flex flex-col w-40 h-40 items-center justify-center px-0 py-[0.39px] relative">
                          {product.hasComplexLayout ? (
                            <div className="relative w-40 h-[159.21px] overflow-hidden">
                              {product.images.map((image, imgIndex) => (
                                <img
                                  key={imgIndex}
                                  className={image.className}
                                  alt={image.alt}
                                  src={image.src}
                                />
                              ))}
                            </div>
                          ) : (
                            product.images.map((image, imgIndex) => (
                              <img
                                key={imgIndex}
                                className={image.className}
                                alt={image.alt}
                                src={image.src}
                              />
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div
                  className={`inline-flex items-start pt-0 pb-2 px-0 z-0 flex-col relative flex-[0_0_auto] ${product.hasMultilineTitle ? "ml-[-0.09px] mr-[-0.09px]" : ""}`}
                >
                  <div
                    className={`inline-flex items-center flex-col relative flex-[0_0_auto] ${product.hasMultilineTitle ? "px-[28.59px] py-0" : ""}`}
                  >
                    {product.hasMultilineTitle ? (
                      <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-[#1d2838] text-lg text-center tracking-[0] leading-7">
                        Custom printed rounded corner
                        <br />
                        stickers
                      </h3>
                    ) : (
                      <h3 className="items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-[#1d2838] text-lg text-center tracking-[0] leading-7 whitespace-nowrap flex relative">
                        {product.title}
                      </h3>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="flex flex-col items-center gap-5 pt-8 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
        <header className="items-center relative self-stretch flex-[0_0_auto] flex flex-col w-full">
          <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
            Our Process
          </h2>
        </header>

        <div className="flex flex-col w-[600px] items-center relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
            We take pride in our meticulous process for crafting high-quality
            vinyl stickers. From initial
            <br />
            design concept to the final product, every step is carefully
            executed to ensure superior results.
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-[0px_32px] pt-[60px] pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
          {processSteps.map((step) => (
            <article
              key={step.id}
              className="flex flex-col w-[360px] items-center gap-10 relative self-stretch"
            >
              <div className="items-center relative self-stretch flex-[0_0_auto] flex flex-col w-full">
                <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-3xl leading-9 relative flex items-center justify-center text-center tracking-[0]">
                  {step.step}
                </div>
              </div>

              <div className="items-center relative self-stretch flex-[0_0_auto] flex flex-col w-full">
                <h3 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-xl text-center tracking-[0] leading-7">
                  {step.title}
                </h3>
              </div>

              <div className="relative w-36 h-[136px]">
                <div
                  className="relative h-[105.88%] top-[-5.88%] bg-cover bg-[50%_50%]"
                  style={{ backgroundImage: `url(${step.image})` }}
                />
              </div>
            </article>
          ))}
        </div>

        <section className="flex flex-col items-center gap-5 pt-[92px] pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
          <header className="items-center relative self-stretch flex-[0_0_auto] flex flex-col w-full">
            <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
              Product features
            </h2>
          </header>

          <div className="flex flex-col w-[600px] items-center relative flex-[0_0_auto]">
            <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
              Durability is at the core of our sticker design. Made from premium
              vinyl material, our stickers are
              <br />
              resistant to
              <br />
              fading, tearing, and water damage, ensuring they maintain their
              vibrant appearance even in harsh
              <br />
              conditions.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 pt-5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
            {productFeatures.map((feature) => (
              <div
                key={feature.id}
                className="gap-4 px-px py-[15px] self-stretch w-full flex-[0_0_auto] rounded-[32px] border-[#d0d5db] flex items-center justify-center relative border border-solid"
              >
                <div className="inline-flex flex-col items-start p-1.5 relative flex-[0_0_auto] bg-[#5256f1] rounded-[16777200px]">
                  <img
                    className="relative w-2.5 h-2.5"
                    alt="Feature icon"
                    src={feature.icon}
                  />
                </div>

                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-lg tracking-[0] leading-7 whitespace-nowrap">
                    {feature.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      <section className="items-start pt-32 pb-24 px-24 bg-[#5256f1] rounded-2xl flex flex-col relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-wrap items-center justify-between gap-[0px_0.01px] relative self-stretch w-full flex-[0_0_auto]">
          <div className="relative w-[302.4px] h-[426px]">
            <header className="items-start absolute top-0 left-0 flex flex-col w-full">
              <h2 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-white text-[39.8px] tracking-[0] leading-[48px]">
                Discover The
                <br />
                Difference
                <br />
                With
                <br />
                Vinyl Status
              </h2>
            </header>

            <div className="flex flex-col w-full items-start absolute top-[232px] left-0">
              {vinylStatusFeatures.map((feature) => (
                <div
                  key={feature.id}
                  className="flex items-center gap-3 relative self-stretch w-full flex-[0_0_auto]"
                >
                  <img
                    className="relative w-[30px] h-[30px]"
                    alt="Check mark"
                    src="/img/component-1-102.svg"
                  />

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-lg tracking-[0] leading-7 whitespace-nowrap">
                      <span
                        className={
                          feature.boldText === feature.text.split(" ")[0]
                            ? "font-bold"
                            : "[font-family:'Roboto',Helvetica] font-normal text-white text-lg tracking-[0] leading-7"
                        }
                      >
                        {feature.boldText === "USA"
                          ? "Made in the "
                          : feature.boldText === "Fast Turnaround"
                            ? feature.boldText
                            : feature.boldText}
                      </span>
                      {feature.boldText === "USA" && (
                        <span className="font-bold">USA</span>
                      )}
                      {feature.boldText === "Fast Turnaround" && (
                        <span className="[font-family:'Roboto',Helvetica] font-normal text-white text-lg tracking-[0] leading-7">
                          {" "}
                          on ALL Orders
                        </span>
                      )}
                      {feature.boldText === "Free" && (
                        <span className="[font-family:'Roboto',Helvetica] font-normal text-white text-lg tracking-[0] leading-7">
                          {" "}
                          Shipping on Orders $50+
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col w-full items-start absolute top-[354px] left-0">
              <button className="flex w-[450px] items-center justify-center px-8 py-5 relative flex-[0_0_auto] mr-[-147.60px] bg-[#e06c2d] rounded-[100px] shadow-[0px_1px_2px_#0000000d]">
                <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center leading-8 whitespace-nowrap flex items-center justify-center tracking-[0]">
                  Custom Vinyl Stickers
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col w-[705.59px] items-end relative">
            <div className="flex flex-col max-w-[705.59px] w-[511px] items-start relative flex-[0_0_auto]">
              <div className="flex flex-col w-[511px] h-[292px] items-center justify-center relative">
                <div className="relative w-[511px] h-[292px] bg-[url(/img/clip-path-group.png)] bg-[100%_100%]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};
