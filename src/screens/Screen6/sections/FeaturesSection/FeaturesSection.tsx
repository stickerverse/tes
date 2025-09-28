import React from "react";

export const FeaturesSection = (): JSX.Element => {
  const features = [
    {
      id: 1,
      title: "Easy peel backing",
      description:
        "Our easy peel and stick backing makes\nthe application more effortless than ever.",
      icon: "/img/vector-25.svg",
      iconComponents: [
        {
          src: "/img/vector-26.svg",
          className:
            "absolute w-[55.59%] h-[56.26%] top-[21.43%] left-[21.85%]",
        },
        {
          src: "/img/vector-27.svg",
          className: "absolute w-[6.83%] h-[8.76%] top-[36.23%] left-[32.80%]",
        },
        {
          src: "/img/vector-28.svg",
          className: "absolute w-[9.54%] h-[4.86%] top-[62.81%] left-[48.67%]",
        },
        {
          src: "/img/vector-29.svg",
          className: "absolute w-[4.68%] h-[9.68%] top-[48.13%] left-[31.63%]",
        },
        {
          src: "/img/vector-30.svg",
          className: "absolute w-[8.74%] h-[6.77%] top-[59.85%] left-[36.80%]",
        },
      ],
      position: "left",
      isTop: true,
    },
    {
      id: 2,
      title: "Vibrant ink",
      description:
        "High-quality UV-resistant inks ensure\nyour stickers stay vibrant for years.",
      icon: "/img/component-1-146.svg",
      position: "left",
      isTop: false,
    },
    {
      id: 3,
      title: "Premium printable vinyl",
      description:
        "We use the most premium vinyl on the\nmarket, rated to last over six years in all\nweather conditions.",
      icon: "/img/component-1-147.svg",
      position: "right",
      isTop: true,
    },
    {
      id: 4,
      title: "UV protective laminate",
      description:
        "A layer of matte laminate is applied to\neach sticker, protecting them from the\nelements.",
      icon: "/img/component-1-148.svg",
      position: "right",
      isTop: false,
    },
  ];

  const renderFeatureIcon = (feature) => {
    if (feature.iconComponents) {
      return (
        <div className="flex flex-col max-w-20 w-20 items-start relative">
          <div className="flex flex-col w-20 h-[79.05px] items-center justify-center relative overflow-hidden">
            <div className="relative w-20 h-[79.06px] overflow-hidden">
              <img
                className="absolute w-[98.83%] h-[100.00%] top-0 left-0"
                alt="Vector"
                src={feature.icon}
              />
              {feature.iconComponents.map((component, index) => (
                <img
                  key={index}
                  className={component.className}
                  alt="Vector"
                  src={component.src}
                />
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <img className="relative w-10 h-10" alt="Component" src={feature.icon} />
    );
  };

  const renderConnectorLines = (feature) => {
    if (feature.position === "left") {
      if (feature.isTop) {
        return (
          <>
            <div className="absolute left-[38px] bottom-[-41px] w-[150px] h-0.5 bg-indigo-500" />
            <div className="absolute top-20 left-[calc(50.00%_-_2px)] w-0.5 h-10 bg-indigo-500" />
          </>
        );
      } else {
        return (
          <>
            <div className="-top-10 left-[38px] absolute w-[150px] h-0.5 bg-indigo-500" />
            <div className="absolute left-[calc(50.00%_-_2px)] bottom-20 w-0.5 h-10 bg-indigo-500" />
          </>
        );
      }
    } else {
      if (feature.isTop) {
        return (
          <>
            <div className="right-[38px] bottom-[-41px] absolute w-[150px] h-0.5 bg-indigo-500" />
            <div className="absolute top-20 left-[50.00%] w-0.5 h-10 bg-indigo-500" />
          </>
        );
      } else {
        return (
          <>
            <div className="-top-10 right-[38px] absolute w-[150px] h-0.5 bg-indigo-500" />
            <div className="absolute left-[50.00%] bottom-20 w-0.5 h-10 bg-indigo-500" />
          </>
        );
      }
    }
  };

  const leftFeatures = features.filter((f) => f.position === "left");
  const rightFeatures = features.filter((f) => f.position === "right");

  return (
    <section className="flex flex-col max-w-screen-xl w-[calc(100%_-_433px)] items-center gap-4 px-4 py-16 absolute top-[1144px] left-[216px]">
      <header className="w-[624px] items-center relative flex-[0_0_auto] flex flex-col">
        <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-1-upper font-[number:var(--www-vinylstatus-com-semantic-heading-1-upper-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-semantic-heading-1-upper-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-1-upper-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-1-upper-line-height)] [font-style:var(--www-vinylstatus-com-semantic-heading-1-upper-font-style)]">
          HOW OUR CUSTOM PRINTED DIE
          <br />
          CUT STICKERS COME TO LIFE
        </h1>
      </header>

      <div className="flex flex-col max-w-[700px] w-[700px] items-center relative flex-[0_0_auto]">
        <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#666666] text-[15px] text-center tracking-[0] leading-6">
          Our vinyl products are crafted with precision and attention to detail,
          ensuring durability and
          <br />
          vibrant colors that stand the test of time.
        </p>
      </div>

      <div className="relative self-stretch w-full h-[368px]">
        <div className="flex flex-col w-[calc(100%_-_864px)] h-[calc(100%_-_48px)] items-start justify-between absolute top-0 left-0">
          {leftFeatures.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center gap-6 relative self-stretch w-full flex-[0_0_auto]"
            >
              <div className="inline-flex flex-col items-start pl-0 pr-4 py-0 relative flex-[0_0_auto]">
                <div
                  className={`inline-flex flex-col ${feature.id === 2 ? "min-w-[264px]" : ""} items-start gap-2 relative flex-[0_0_auto]`}
                >
                  <div className="flex flex-col items-end relative self-stretch w-full flex-[0_0_auto]">
                    <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#212121] text-xl text-right tracking-[0] leading-7 whitespace-nowrap">
                      {feature.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-end relative self-stretch w-full flex-[0_0_auto]">
                    <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#666666] text-[13.1px] text-right tracking-[0] leading-5">
                      {feature.description.split("\n").map((line, index) => (
                        <React.Fragment key={index}>
                          {line}
                          {index <
                            feature.description.split("\n").length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                <div className="absolute w-full h-full top-0 left-0">
                  {renderConnectorLines(feature)}
                </div>

                <div className="flex w-20 h-20 items-center justify-center relative bg-indigo-500 rounded-[16777200px]">
                  {renderFeatureIcon(feature)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col w-[calc(100%_-_864px)] h-[calc(100%_-_48px)] items-start justify-between absolute top-0 left-[864px]">
          {rightFeatures.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center gap-6 relative self-stretch w-full flex-[0_0_auto]"
            >
              <div className="inline-flex flex-col items-start relative flex-[0_0_auto] z-[1]">
                <div className="absolute w-full h-full top-0 left-0">
                  {renderConnectorLines(feature)}
                </div>

                <div className="flex w-20 h-20 items-center justify-center relative bg-indigo-500 rounded-[16777200px]">
                  {renderFeatureIcon(feature)}
                </div>
              </div>

              <div className="inline-flex flex-col items-start pl-4 pr-0 py-0 relative flex-[0_0_auto] z-0">
                <div className="inline-flex flex-col min-w-[264px] items-start gap-2 relative flex-[0_0_auto]">
                  <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#212121] text-xl tracking-[0] leading-7 whitespace-nowrap">
                      {feature.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                    <p
                      className={`relative flex items-center justify-center w-fit mt-[-1.00px] ${feature.id === 3 ? "font-www-vinylstatus-com-inter-regular font-[number:var(--www-vinylstatus-com-inter-regular-font-weight)] text-[length:var(--www-vinylstatus-com-inter-regular-font-size)] tracking-[var(--www-vinylstatus-com-inter-regular-letter-spacing)] leading-[var(--www-vinylstatus-com-inter-regular-line-height)] [font-style:var(--www-vinylstatus-com-inter-regular-font-style)]" : "[font-family:'Inter',Helvetica] font-normal text-[13.2px] tracking-[0] leading-5"} text-[#666666]`}
                    >
                      {feature.description.split("\n").map((line, index) => (
                        <React.Fragment key={index}>
                          {line}
                          {index <
                            feature.description.split("\n").length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex w-[calc(100%_-_800px)] items-start justify-center px-6 py-0 absolute top-[9px] left-[400px]">
          <div className="inline-flex flex-col items-start relative self-stretch flex-[0_0_auto]">
            <div className="relative max-w-[400px] w-[400px] h-[302.96px] bg-[url(/img/sticker-layer-visual.png)] bg-cover bg-[50%_50%]" />
          </div>
        </div>
      </div>
    </section>
  );
};
