import React, { useState } from "react";

export const ProductFeaturesSection = (): JSX.Element => {
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [sizeValue, setSizeValue] = useState(8);
  const [textInput, setTextInput] = useState("");
  const [selectedFont, setSelectedFont] = useState("machanic");
  const [selectedColor, setSelectedColor] = useState("Black");
  const [selectedBackgroundColor, setSelectedBackgroundColor] =
    useState("White");
  const [removeBackground, setRemoveBackground] = useState(false);

  const starRating = Array(5).fill(null);

  const productFeatures = [
    {
      icon: "/img/component-1-183.svg",
      text: "Premium Quality Custom Instagram User Name Die-Cut Vinyl Sticker / Decal",
    },
    {
      icon: "/img/component-1-188.svg",
      text: "Our stickers feature precisely cut lettering with no background",
    },
    {
      icon: "/img/component-1-187.svg",
      text: "Premium transfer tape for easy application",
    },
    {
      icon: "/img/component-1-188.svg",
      text: "Fully weatherproof.",
    },
    {
      icon: "/img/component-1-187.svg",
      text: "48-hour turn-around for all orders",
    },
    {
      icon: "/img/component-1-188.svg",
      text: "Double click on IG Logo to resize it, if desired.",
    },
  ];

  const pricingTiers = [
    {
      quantity: 1,
      price: 11,
      pricePerPiece: null,
      originalPrice: null,
      highlighted: true,
    },
    {
      quantity: 2,
      price: 18,
      pricePerPiece: 9.0,
      originalPrice: null,
      highlighted: false,
    },
    {
      quantity: 3,
      price: 24,
      pricePerPiece: 8.0,
      originalPrice: null,
      highlighted: false,
    },
    {
      quantity: 5,
      price: 35,
      pricePerPiece: 7.0,
      originalPrice: null,
      highlighted: false,
    },
    {
      quantity: 10,
      price: 52,
      pricePerPiece: 5.2,
      originalPrice: 57,
      highlighted: false,
    },
    {
      quantity: 25,
      price: 102,
      pricePerPiece: 4.08,
      originalPrice: 113,
      highlighted: false,
    },
    {
      quantity: 100,
      price: 239,
      pricePerPiece: 2.39,
      originalPrice: 266,
      highlighted: false,
    },
    {
      quantity: 500,
      price: 706,
      pricePerPiece: 1.41,
      originalPrice: 785,
      highlighted: false,
    },
  ];

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(1, selectedQuantity + change);
    setSelectedQuantity(newQuantity);
  };

  const handleSizeChange = (change: number) => {
    const newSize = Math.max(1, sizeValue + change);
    setSizeValue(newSize);
  };

  const selectedTier =
    pricingTiers.find((tier) => tier.quantity === selectedQuantity) ||
    pricingTiers[0];

  return (
    <section className="flex flex-col w-[1280px] items-start gap-14 px-10 py-0 relative flex-[0_0_auto]">
      <div className="flex items-start justify-center gap-10 px-10 py-0 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col w-[448px] items-start gap-6 relative">
          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] bg-[#ffffff01] rounded-2xl overflow-hidden shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]">
              <img
                className="relative self-stretch w-full h-[464px] object-cover"
                alt="Product preview"
                src="/img/container-3.svg"
              />

              <button
                className="flex w-11 h-11 items-center justify-center p-px absolute top-[calc(50.00%_-_22px)] left-4 bg-[#fffefee6] rounded-[16777200px] overflow-hidden border border-solid border-neutral-200 shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] opacity-0 hover:opacity-100 transition-opacity"
                aria-label="Previous image"
              >
                <img
                  className="relative w-4 h-4"
                  alt="Previous"
                  src="/img/component-1.png"
                />
              </button>

              <button
                className="flex w-11 h-11 items-center justify-center p-px absolute top-[calc(50.00%_-_22px)] right-4 bg-[#fffefee6] rounded-[16777200px] overflow-hidden border border-solid border-neutral-200 shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] opacity-0 hover:opacity-100 transition-opacity"
                aria-label="Next image"
              >
                <img
                  className="relative w-4 h-4"
                  alt="Next"
                  src="/img/image.png"
                />
              </button>
            </div>

            <div className="flex w-full items-start justify-center absolute left-0 bottom-4">
              <div className="inline-flex flex-col items-start px-3 py-1.5 relative self-stretch flex-[0_0_auto] bg-[#00000099] rounded-[16777200px] backdrop-blur-sm backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4px)_brightness(100%)]">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-sm leading-5 whitespace-nowrap flex items-center justify-center tracking-[0]">
                  1 / 4
                </div>
              </div>
            </div>
          </div>

          <img
            className="relative self-stretch w-full flex-[0_0_auto] object-cover"
            alt="Additional product view"
            src="/img/container-4.svg"
          />
        </div>

        <div className="flex flex-col max-w-[720px] items-start gap-8 relative flex-1 grow">
          <div className="relative self-stretch w-full h-[605.5px]">
            <div className="w-full items-start absolute top-0 left-0 flex flex-col">
              <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] tracking-[0] leading-[63px]">
                Custom Instagram Username
                <br />
                Stickers / Decals
              </h1>
            </div>

            <div className="flex w-full items-center pt-0 pb-1.5 px-0 absolute top-[132px] left-0">
              <div className="inline-flex items-center relative flex-[0_0_auto]">
                {starRating.map((_, index) => (
                  <img
                    key={index}
                    className="relative w-[25px] h-[25px]"
                    alt="Star rating"
                    src="/img/component-1-182.svg"
                  />
                ))}

                <div className="inline-flex flex-col items-start pl-2.5 pr-0 py-0 relative flex-[0_0_auto]">
                  <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-bold text-neutral-950 text-lg tracking-[0] leading-7 whitespace-nowrap">
                    4.9 rating across 1983 reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute top-[172px] left-0 w-[145px] h-7 flex items-center justify-center font-www-vinylstatus-com-lato-bold font-[number:var(--www-vinylstatus-com-lato-bold-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-lato-bold-font-size)] tracking-[var(--www-vinylstatus-com-lato-bold-letter-spacing)] leading-[var(--www-vinylstatus-com-lato-bold-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-lato-bold-font-style)]">
              Starting at $10.00
            </div>

            <div className="absolute top-[220px] left-0 w-[60px] h-1 border-2 border-solid border-[#697282]" />

            <div className="absolute top-[244px] left-0 flex flex-col w-full items-start">
              {productFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="items-center pt-[7px] pb-2 px-0 border-b [border-bottom-style:solid] border-[#ececec] flex relative self-stretch w-full flex-[0_0_auto]"
                >
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="flex flex-col w-[46px] h-[43.5px] items-center justify-center pl-0 pr-2.5 py-[3.75px] relative">
                      <img
                        className="relative w-9 h-9"
                        alt="Feature icon"
                        src={feature.icon}
                      />
                    </div>
                  </div>

                  <p className="font-www-vinylstatus-com-semantic-item font-[number:var(--www-vinylstatus-com-semantic-item-font-weight)] text-black leading-[var(--www-vinylstatus-com-semantic-item-line-height)] relative flex items-center justify-center w-fit mt-[-1.00px] text-[length:var(--www-vinylstatus-com-semantic-item-font-size)] tracking-[var(--www-vinylstatus-com-semantic-item-letter-spacing)] [font-style:var(--www-vinylstatus-com-semantic-item-font-style)]">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <button className="inline-flex items-center justify-center pt-[11.75px] pb-[12.25px] px-6 relative flex-[0_0_auto] bg-[#f97805] rounded-lg shadow-[0px_1px_2px_#0000000d] hover:bg-[#e66d04] transition-colors">
              <div className="relative w-fit mt-[-1.00px] font-www-vinylstatus-com-lato-black-upper font-[number:var(--www-vinylstatus-com-lato-black-upper-font-weight)] text-white text-[length:var(--www-vinylstatus-com-lato-black-upper-font-size)] text-center leading-[var(--www-vinylstatus-com-lato-black-upper-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-lato-black-upper-letter-spacing)] [font-style:var(--www-vinylstatus-com-lato-black-upper-font-style)]">
                CREATE YOUR STICKER
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-10 px-10 py-0 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col items-start pt-5 pb-0 px-[15px] relative self-stretch w-full flex-[0_0_auto] bg-[#f9f9f9]">
          <div className="flex flex-col items-start p-px relative self-stretch w-full flex-[0_0_auto] border border-dashed border-[#d0d5db]">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <img
                className="absolute top-0 left-0 w-[1088px] h-[272px]"
                alt="Design preview background"
                src="/img/image-13.png"
              />

              <div className="relative self-stretch w-full h-[272px]">
                <img
                  className="absolute w-[2.26%] h-[9.26%] top-[47.40%] left-[19.16%]"
                  alt="Design element"
                  src="/img/vector-32.svg"
                />

                <img
                  className="absolute w-[15.04%] h-[60.19%] top-[23.96%] left-[4.12%]"
                  alt="Instagram icon"
                  src="/img/icon-instagram2.png"
                />

                <img
                  className="absolute w-[79.52%] h-[48.15%] top-[33.92%] left-[19.91%]"
                  alt="Text area preview"
                  src="/img/textarea-1621870455680.png"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-center gap-5 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex flex-col w-[550px] items-start gap-3.5 relative self-stretch">
            <div className="relative self-stretch w-full h-[136px]">
              <label
                htmlFor="text-input"
                className="absolute top-0 left-0 w-[35px] h-6 [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-base leading-6 whitespace-nowrap flex items-center justify-center tracking-[0]"
              >
                Text:
              </label>

              <div className="absolute top-[3px] left-10 w-[136px] h-5 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm tracking-[0] leading-5 whitespace-nowrap">
                Please write carefully.
              </div>

              <button
                className="flex w-5 items-center justify-center absolute top-[3px] left-[180px] bg-gray-200 rounded-[16777200px] hover:bg-gray-300 transition-colors"
                aria-label="Help information"
              >
                <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#354152] text-sm text-center leading-5 whitespace-nowrap flex items-center justify-center tracking-[0]">
                  ?
                </div>
              </button>

              <input
                id="text-input"
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                maxLength={16}
                className="absolute w-full top-6 left-0 h-[52px] rounded-2xl border-2 border-solid border-[#9c9c9c] px-4 py-3 text-base focus:border-[#f97805] focus:outline-none"
                placeholder="Enter your text"
              />

              <div className="absolute top-[79px] left-0 w-[138px] h-5 flex items-center justify-center font-www-vinylstatus-com-semantic-small font-[number:var(--www-vinylstatus-com-semantic-small-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-small-font-size)] tracking-[var(--www-vinylstatus-com-semantic-small-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-small-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-small-font-style)]">
                {16 - textInput.length} characters remaining
              </div>

              <div className="flex w-full items-start px-0 py-1.5 absolute top-[100px] left-0">
                <label className="inline-flex items-center gap-1 relative self-stretch flex-[0_0_auto] cursor-pointer">
                  <img
                    className="relative w-6 h-6"
                    alt="Transfer sticker icon"
                    src="/img/component-1-189.svg"
                  />

                  <p className="relative flex items-center justify-center w-fit [font-family:'Roboto',Helvetica] font-bold text-neutral-950 text-sm tracking-[0] leading-5 whitespace-nowrap">
                    Remove background color (transfer sticker)
                  </p>

                  <input
                    type="checkbox"
                    checked={removeBackground}
                    onChange={(e) => setRemoveBackground(e.target.checked)}
                    className="relative w-[13px] h-[13px] bg-white rounded-[2.5px] border border-solid border-[#6f6f7b] appearance-none checked:bg-[#f97805] checked:border-[#f97805]"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <label
                htmlFor="font-select"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-base tracking-[0] leading-6 whitespace-nowrap"
              >
                Font
              </label>

              <select
                id="font-select"
                value={selectedFont}
                onChange={(e) => setSelectedFont(e.target.value)}
                className="flex flex-col items-start px-3 py-2.5 relative self-stretch w-full flex-[0_0_auto] rounded-2xl border-2 border-solid border-[#9c9c9c] bg-white focus:border-[#f97805] focus:outline-none"
              >
                <option value="machanic">machanic</option>
                <option value="arial">Arial</option>
                <option value="helvetica">Helvetica</option>
              </select>
            </div>

            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <label
                htmlFor="color-select"
                className="text-base leading-6 relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 tracking-[0] whitespace-nowrap"
              >
                Color
              </label>

              <div className="flex flex-col items-start p-2 relative self-stretch w-full flex-[0_0_auto] rounded-2xl border-2 border-solid border-[#9c9c9c]">
                <div className="flex items-center gap-1 px-2.5 py-1.5 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative w-6 h-6 bg-black rounded-[16777200px] border border-solid border-[#999999]" />

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="text-[length:var(--www-vinylstatus-com-roboto-regular-font-size)] leading-[var(--www-vinylstatus-com-roboto-regular-line-height)] relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-roboto-regular font-[number:var(--www-vinylstatus-com-roboto-regular-font-weight)] text-neutral-950 tracking-[var(--www-vinylstatus-com-roboto-regular-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-roboto-regular-font-style)]">
                      {selectedColor}
                    </div>
                  </div>

                  <div className="pl-[421.39px] pr-0 py-0 flex flex-col min-w-6 h-6 items-end relative flex-1 grow">
                    <div className="ml-[-0.39px] flex flex-col w-6 h-6 items-end justify-center relative">
                      <img
                        className="relative flex-1 w-6 grow"
                        alt="Dropdown arrow"
                        src="/img/component-1-191.svg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <label
                htmlFor="background-color-select"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-base tracking-[0] leading-6 whitespace-nowrap"
              >
                Background Color
              </label>

              <div className="flex flex-col items-start p-2 relative self-stretch w-full flex-[0_0_auto] rounded-2xl border-2 border-solid border-[#9c9c9c]">
                <div className="flex items-center gap-1 px-2.5 py-1.5 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="w-6 h-6 rounded-[16777200px] border-[#999999] relative bg-white border border-solid" />

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="text-[length:var(--www-vinylstatus-com-roboto-regular-font-size)] leading-[var(--www-vinylstatus-com-roboto-regular-line-height)] relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-roboto-regular font-[number:var(--www-vinylstatus-com-roboto-regular-font-weight)] text-neutral-950 tracking-[var(--www-vinylstatus-com-roboto-regular-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-roboto-regular-font-style)]">
                      {selectedBackgroundColor}
                    </div>
                  </div>

                  <div className="pl-[419.91px] pr-0 py-0 flex flex-col min-w-6 h-6 items-end relative flex-1 grow">
                    <div className="ml-[-0.91px] flex flex-col w-6 h-6 items-end justify-center relative">
                      <img
                        className="relative flex-1 w-6 grow"
                        alt="Dropdown arrow"
                        src="/img/component-1-191.svg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col w-[550px] items-start relative self-stretch">
            <label
              htmlFor="size-input"
              className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-label font-[number:var(--www-vinylstatus-com-semantic-label-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-label-font-size)] tracking-[var(--www-vinylstatus-com-semantic-label-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-label-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-label-font-style)]"
            >
              Size (in)
            </label>

            <div className="flex items-center relative self-stretch w-full flex-[0_0_auto]">
              <div className="inline-flex flex-col items-start pl-0 pr-1.5 py-0 relative flex-[0_0_auto]">
                <div className="relative w-[72px] h-[50.39px]">
                  <div className="flex flex-col w-[72px] items-start p-3 absolute top-0 left-0 bg-white rounded-2xl overflow-hidden border-2 border-solid border-[#9c9c9c]">
                    <div className="flex items-center relative self-stretch w-full flex-[0_0_auto]">
                      <div className="flex flex-col items-start relative flex-1 grow">
                        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] overflow-scroll">
                          <input
                            id="size-input"
                            type="number"
                            value={sizeValue}
                            onChange={(e) =>
                              setSizeValue(Number(e.target.value))
                            }
                            min="1"
                            className="relative self-stretch [font-family:'Roboto',Helvetica] font-normal text-neutral-700 text-[17.6px] leading-[26.4px] flex items-center justify-center tracking-[0] bg-transparent border-none outline-none"
                          />
                        </div>
                      </div>

                      <div className="relative self-stretch w-[15px] opacity-0" />
                    </div>
                  </div>

                  <div className="absolute top-0 left-[72px] w-px h-[47px]">
                    <button
                      onClick={() => handleSizeChange(1)}
                      className="absolute h-[50.00%] top-0 -left-8 w-8 flex justify-center border-b-2 [border-bottom-style:solid] border-l-2 [border-left-style:solid] border-[#9c9c9c] hover:bg-gray-100 transition-colors"
                      aria-label="Increase size"
                    >
                      <div className="mt-[-0.8px] w-[9.68px] h-[23px] ml-[2.3px] font-www-vinylstatus-com-trebuchet-MS-bold font-[number:var(--www-vinylstatus-com-trebuchet-MS-bold-font-weight)] text-[#333333] text-[length:var(--www-vinylstatus-com-trebuchet-MS-bold-font-size)] text-center leading-[var(--www-vinylstatus-com-trebuchet-MS-bold-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-trebuchet-MS-bold-letter-spacing)] [font-style:var(--www-vinylstatus-com-trebuchet-MS-bold-font-style)]">
                        +
                      </div>
                    </button>

                    <button
                      onClick={() => handleSizeChange(-1)}
                      className="absolute h-[50.00%] top-[52.13%] -left-8 w-8 flex justify-center border-l-2 [border-left-style:solid] border-[#9c9c9c] hover:bg-gray-100 transition-colors"
                      aria-label="Decrease size"
                    >
                      <div className="mt-[-0.8px] w-[6.2px] h-[23px] ml-[2.3px] font-www-vinylstatus-com-trebuchet-MS-bold font-[number:var(--www-vinylstatus-com-trebuchet-MS-bold-font-weight)] text-[#333333] text-[length:var(--www-vinylstatus-com-trebuchet-MS-bold-font-size)] text-center leading-[var(--www-vinylstatus-com-trebuchet-MS-bold-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-trebuchet-MS-bold-letter-spacing)] [font-style:var(--www-vinylstatus-com-trebuchet-MS-bold-font-style)]">
                        -
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-base tracking-[0] leading-6 whitespace-nowrap">
                  W × 1.58 H
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start pt-5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
              <div className="items-start relative self-stretch w-full flex-[0_0_auto] flex flex-col">
                <h3 className="relative flex items-center justify-center self-stretch mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-5 font-[number:var(--www-vinylstatus-com-semantic-heading-5-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-heading-5-font-size)] tracking-[var(--www-vinylstatus-com-semantic-heading-5-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-5-line-height)] [font-style:var(--www-vinylstatus-com-semantic-heading-5-font-style)]">
                  Select a Quantity
                </h3>
              </div>

              <div className="flex flex-col items-start gap-2.5 pt-1.5 pb-4 px-1.5 relative self-stretch w-full flex-[0_0_auto] bg-[#fdfbfb]">
                {pricingTiers.map((tier, index) => (
                  <button
                    key={tier.quantity}
                    onClick={() => setSelectedQuantity(tier.quantity)}
                    className={`flex items-start justify-center pl-0 pr-[179.33px] py-0 w-full relative self-stretch flex-[0_0_auto] hover:bg-gray-100 transition-colors ${
                      tier.highlighted ? "bg-[#ffecd4]" : ""
                    }`}
                  >
                    <div className="flex flex-col w-[179.33px] items-start relative self-stretch">
                      <div className="relative w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-label font-[number:var(--www-vinylstatus-com-semantic-label-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-label-font-size)] leading-[var(--www-vinylstatus-com-semantic-label-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-semantic-label-letter-spacing)] [font-style:var(--www-vinylstatus-com-semantic-label-font-style)]">
                        {tier.quantity}
                      </div>
                    </div>

                    <div className="flex flex-col w-[179.34px] items-end relative self-stretch ml-[-8.53e-14px]">
                      <div className="inline-flex items-start gap-1 relative flex-[0_0_auto]">
                        {tier.originalPrice && (
                          <div className="inline-flex items-start justify-end relative flex-[0_0_auto]">
                            <div className="font-www-vinylstatus-com-semantic-label-strikethrough font-[number:var(--www-vinylstatus-com-semantic-label-strikethrough-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-label-strikethrough-font-size)] text-right leading-[var(--www-vinylstatus-com-semantic-label-strikethrough-line-height)] line-through relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[var(--www-vinylstatus-com-semantic-label-strikethrough-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-label-strikethrough-font-style)]">
                              ${tier.originalPrice}
                            </div>
                          </div>
                        )}

                        <div className="font-www-vinylstatus-com-semantic-label font-[number:var(--www-vinylstatus-com-semantic-label-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-label-font-size)] text-right leading-[var(--www-vinylstatus-com-semantic-label-line-height)] relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[var(--www-vinylstatus-com-semantic-label-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-label-font-style)]">
                          ${tier.price}
                        </div>
                      </div>
                    </div>

                    {tier.pricePerPiece && (
                      <div className="flex flex-col w-[179.33px] items-end relative self-stretch">
                        <div className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-label font-[number:var(--www-vinylstatus-com-semantic-label-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-label-font-size)] text-right tracking-[var(--www-vinylstatus-com-semantic-label-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-label-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-label-font-style)]">
                          ${tier.pricePerPiece.toFixed(2)} / Piece
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-5 pt-2 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
              <div className="inline-flex items-center p-0.5 relative self-stretch flex-[0_0_auto] rounded-2xl overflow-hidden border-2 border-solid border-[#9c9c9c]">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="inline-flex flex-col items-start pl-2 pr-2.5 py-4 relative self-stretch flex-[0_0_auto] border-r-2 [border-right-style:solid] border-[#999999] hover:bg-gray-100 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <img
                    className="relative w-3 h-3"
                    alt="Decrease"
                    src="/img/component-1-192.svg"
                  />
                </button>

                <div className="flex max-w-12 w-12 items-start px-0 py-[13.75px] relative self-stretch bg-[#ffffff01] rounded-lg overflow-hidden shadow-[0px_1px_2px_#0000000d]">
                  <div className="inline-flex flex-col items-center px-[20.06px] py-0 relative self-stretch flex-[0_0_auto] overflow-scroll">
                    <div className="relative w-fit font-www-vinylstatus-com-semantic-input font-[number:var(--www-vinylstatus-com-semantic-input-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-input-font-size)] text-center leading-[var(--www-vinylstatus-com-semantic-input-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-semantic-input-letter-spacing)] [font-style:var(--www-vinylstatus-com-semantic-input-font-style)]">
                      {selectedQuantity}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleQuantityChange(1)}
                  className="inline-flex flex-col items-start pl-2.5 pr-2 py-4 relative self-stretch flex-[0_0_auto] border-l-2 [border-left-style:solid] border-[#999999] hover:bg-gray-100 transition-colors"
                  aria-label="Increase quantity"
                >
                  <img
                    className="relative w-3 h-3"
                    alt="Increase"
                    src="/img/component-1-193.svg"
                  />
                </button>
              </div>

              <div className="inline-flex flex-wrap items-center gap-[0px_0px] relative self-stretch flex-[0_0_auto]">
                <button className="all-[unset] box-border inline-flex h-12 items-center justify-center px-6 py-0 relative flex-[0_0_auto] bg-[#f97805] rounded-lg shadow-[0px_1px_2px_#0000000d] hover:bg-[#e66d04] transition-colors">
                  <div className="relative flex items-center justify-center w-fit font-www-vinylstatus-com-semantic-button-upper font-[number:var(--www-vinylstatus-com-semantic-button-upper-font-weight)] text-[#f9f9f9] text-[length:var(--www-vinylstatus-com-semantic-button-upper-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-button-upper-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-button-upper-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-button-upper-font-style)]">
                    ADD TO CART ${selectedTier.price}.00
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
