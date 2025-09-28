import React, { useState } from "react";
import { Link } from "react-router-dom";

export const HeroSection = (): JSX.Element => {
  const [selectedSize, setSelectedSize] = useState("2x2");
  const [selectedQuantity, setSelectedQuantity] = useState(50);

  const features = [
    { icon: "✓", text: "5000+ 5-Star Reviews" },
    { icon: "✓", text: "Highly Durable" },
    { icon: "✓", text: "Vibrant Colors" },
  ];

  const sizes = [
    { id: "2x2", label: '2" x 2"' },
    { id: "3x3", label: '3" x 3"' },
    { id: "4x4", label: '4" x 4"' },
    { id: "5x5", label: '5" x 5"' },
    { id: "custom", label: "Custom Size" },
  ];

  const quantities = [
    { quantity: 50, price: 57, priceEach: 1.15 },
    { quantity: 100, price: 70, priceEach: 0.7 },
    { quantity: 250, price: 102, priceEach: 0.41 },
    { quantity: 300, price: 111, priceEach: 0.37 },
    { quantity: 500, price: 147, priceEach: 0.29 },
    { quantity: 1000, price: 225, priceEach: 0.22 },
    { quantity: 2000, price: 360, priceEach: 0.18 },
    { quantity: 3000, price: 481, priceEach: 0.16 },
    { quantity: 5000, price: 702, priceEach: 0.14 },
    { quantity: 10000, price: 1191, priceEach: 0.12 },
  ];

  return (
    <section className="flex flex-col min-w-[1504px] max-w-[1504px] w-[calc(100%_-_209px)] items-start absolute top-7 -left-2">
      <div className="flex flex-col w-[1728px] min-h-[900px] items-start pt-0 pb-[79px] px-24 relative flex-[0_0_auto] mr-[-224.00px]">
        <img
          className="absolute h-full top-0 left-0 w-[1728px]"
          alt="Hero background"
          src="/img/image-12.png"
        />

        <div className="flex max-w-screen-2xl items-end gap-[97px] pl-24 pr-4 pt-[66px] pb-8 relative w-full flex-[0_0_auto]">
          <div className="relative w-[712px] h-[693px]">
            <header className="w-[calc(100%_-_16px)] items-center absolute top-0 left-2 flex flex-col">
              <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] [text-shadow:4px_4px_8px_#000000b2] [font-family:'Inter',Helvetica] font-bold text-white text-6xl text-center tracking-[0] leading-[76px]">
                Custom printed die
                <br />
                cut stickers
              </h1>
            </header>

            <div className="flex flex-col w-[calc(100%_-_16px)] items-center absolute top-[168px] left-2">
              <div className="flex w-[488px] min-h-[21px] items-center justify-center gap-4 relative flex-[0_0_auto]">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex w-[161.8px] items-center gap-2 relative"
                  >
                    <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Lucida_Grande-Regular',Helvetica] font-normal text-[#fa2b36] text-xl text-center tracking-[0] leading-7 whitespace-nowrap flex items-center justify-center">
                        {feature.icon}
                      </div>
                    </div>

                    <div className="inline-flex flex-col items-center relative flex-[0_0_auto] mr-[-1.20px]">
                      <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [text-shadow:4px_4px_8px_#000000b2] [font-family:'Roboto',Helvetica] font-bold text-white text-sm text-center tracking-[0] leading-[17.5px] whitespace-nowrap">
                        {feature.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex w-[calc(100%_-_16px)] items-center justify-center gap-2 absolute top-[488px] left-2">
              <div className="flex flex-col max-w-[696px] w-5 items-start relative">
                <div className="flex flex-col w-5 h-[19.05px] items-center justify-center p-0 relative">
                  <div className="relative w-5 h-[19.05px]">
                    <img
                      className="absolute w-[85.12%] h-[89.38%] top-[5.31%] left-[7.44%]"
                      alt="Guarantee icon"
                      src="/img/vector-23.svg"
                    />

                    <img
                      className="absolute w-[91.67%] h-[96.25%] top-0 left-[4.17%]"
                      alt="Guarantee badge"
                      src="/img/vector-24.svg"
                    />
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
                <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-6 whitespace-nowrap">
                  101% Satisfaction Guaranteed
                </div>
              </div>
            </div>

            <div className="absolute w-[calc(100%_-_328px)] top-[220px] left-[164px] h-[244px] flex rounded-[10px] overflow-hidden">
              <div className="flex-1 w-96 flex">
                <div className="flex w-96 h-[244.48px] relative flex-col max-w-[1728px] items-start rounded-[10px] overflow-hidden">
                  <div className="flex flex-col w-96 h-[244.48px] items-center justify-center px-0 py-[28.21px] relative">
                    <div className="relative w-96 h-[188.06px] bg-[url(/img/clip-path-group-1.png)] bg-[100%_100%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="flex flex-col max-w-[347px] w-[347px] items-start justify-center relative self-stretch">
            <form className="flex flex-col max-w-[347px] h-[723px] items-start relative w-full rounded-[10px]">
              <div className="flex flex-col max-w-[500px] items-start px-px py-[25px] relative w-full flex-[0_0_auto] bg-white rounded-[14px] overflow-hidden border border-solid border-neutral-200 shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
                <div className="flex flex-col items-start gap-4 px-4 py-2 relative self-stretch w-full flex-[0_0_auto]">
                  <fieldset className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                    <legend className="items-start relative self-stretch w-full flex-[0_0_auto] flex flex-col">
                      <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 text-sm tracking-[0] leading-5">
                        Step 1: Select a Size
                      </p>
                    </legend>

                    <div className="h-[104px] relative self-stretch w-full">
                      {sizes.map((size, index) => {
                        const row = Math.floor(index / 2);
                        const col = index % 2;
                        const isSelected = selectedSize === size.id;

                        return (
                          <button
                            key={size.id}
                            type="button"
                            onClick={() => setSelectedSize(size.id)}
                            className={`flex-col w-[calc(100%_-_158px)] p-[9px] absolute top-${row === 0 ? "0" : row === 1 ? "9" : "[72px]"} ${col === 0 ? "left-0" : "left-[158px]"} rounded-lg border border-solid flex items-center ${
                              isSelected
                                ? "bg-[#ffecd4] border-[#ffb869]"
                                : "border-neutral-200 hover:border-neutral-300"
                            }`}
                          >
                            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 text-sm text-center tracking-[0] leading-[14px] whitespace-nowrap">
                              {size.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset className="flex flex-col items-start gap-2 pt-0 pb-3 px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <legend className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                      <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 text-sm tracking-[0] leading-5">
                        Step 2: Select a Quantity
                      </p>
                    </legend>

                    <div className="flex flex-col items-start gap-0.5 flex-[0_0_auto] relative self-stretch w-full">
                      {quantities.map((item) => {
                        const isSelected = selectedQuantity === item.quantity;

                        return (
                          <button
                            key={item.quantity}
                            type="button"
                            onClick={() => setSelectedQuantity(item.quantity)}
                            className={`flex flex-col items-start px-2.5 py-[3px] relative self-stretch w-full flex-[0_0_auto] ${
                              isSelected ? "bg-[#ffecd4]" : "hover:bg-gray-50"
                            }`}
                          >
                            <div className="justify-center p-1 relative self-stretch w-full flex-[0_0_auto] flex items-center">
                              <div className="flex items-center justify-between pr-[5.68e-14px] pl-0 py-0 relative flex-1 grow">
                                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                                  <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 text-[15px] leading-[15px] flex items-center justify-center tracking-[0] whitespace-nowrap">
                                    {item.quantity.toLocaleString()}
                                  </div>
                                </div>

                                <div className="inline-flex items-center gap-8 relative flex-[0_0_auto]">
                                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                                    <div className="[font-family:'Roboto',Helvetica] font-bold text-neutral-950 text-sm leading-5 relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[0] whitespace-nowrap">
                                      ${item.price}
                                    </div>
                                  </div>

                                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                                    <div className="w-fit [font-family:'Roboto',Helvetica] font-medium text-[#00a63d] text-sm tracking-[0] leading-5 whitespace-nowrap relative flex items-center justify-center mt-[-1.00px]">
                                      ${item.priceEach.toFixed(2)} each
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        className="flex flex-col items-start px-2.5 py-[3px] relative self-stretch w-full flex-[0_0_auto] hover:bg-gray-50"
                      >
                        <div className="justify-center p-1 relative self-stretch w-full flex-[0_0_auto] flex items-center">
                          <div className="flex items-center relative flex-1 grow">
                            <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                              <div className="text-[15px] leading-[15px] relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 tracking-[0] whitespace-nowrap">
                                Custom Quantity
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </fieldset>

                  <Link to="/thestickerverseu46comu47create" className="w-full">
                    <button
                      type="submit"
                      className="all-[unset] box-border flex h-16 items-center justify-center px-10 py-8 relative self-stretch w-full bg-[#f97805] rounded-[16777200px] shadow-[0px_1px_2px_#0000000d] hover:bg-[#e66d04] transition-colors"
                    >
                      <div className="flex-1 mt-[-17.00px] mb-[-15.00px] font-bold text-2xl text-center leading-8 relative flex items-center justify-center [font-family:'Inter',Helvetica] text-white tracking-[0]">
                        CONTINUE
                      </div>
                    </button>
                  </Link>
                </div>
              </div>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
};
