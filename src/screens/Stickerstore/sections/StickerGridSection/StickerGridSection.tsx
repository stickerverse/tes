import React from "react";

const relatedTopics = [
  "music bands",
  "heavy metal",
  "the beatles",
  "pink floyd",
  "queen band freddie mercury",
  "one direction",
  "pop music",
  "punk music",
  "english rock bands",
  "80s music",
  "90s music",
  "music",
];

const stickerProducts = [
  {
    id: 1,
    title: "Oasis Sticker",
    artist: "Kawaii Rolls 32",
    price: "$2.24",
    originalPrice: "$2.99",
    discount: "25% off",
    image: "/img/item-preview-oasis-designed-and-sold-by-kawaii-rolls-32.png",
    hasVerifiedBadge: false,
    favoriteIcon: "/img/vector-16.svg",
    cartIcon: "/img/component-2-15.svg",
  },
  {
    id: 2,
    title: "American alternative nu metal band ><d…",
    artist: "gelatomint",
    price: "$4.30",
    originalPrice: "$5.73",
    discount: "25% off",
    image:
      "/img/item-preview-american-alternative-nu-metal-band-deftones-d.png",
    hasVerifiedBadge: false,
    favoriteIcon: "/img/vector-16.svg",
    cartIcon: "/img/component-2-15.svg",
  },
  {
    id: 3,
    title: "puppy playing with billiard balls on the fl…",
    artist: "rahmatari",
    price: "$4.43",
    originalPrice: "$5.90",
    discount: "25% off",
    image:
      "/img/item-preview-puppy-playing-with-billiard-balls-on-the-floor-r.png",
    hasVerifiedBadge: false,
    favoriteIcon: "/img/vector-16.svg",
    cartIcon: "/img/component-2-15.svg",
  },
  {
    id: 4,
    title: "ok computer Sticker",
    artist: "altstopco",
    price: "$2.80",
    originalPrice: "$3.74",
    discount: "25% off",
    image: "/img/item-preview-ok-computer-designed-and-sold-by-altstopco.png",
    hasVerifiedBadge: true,
    favoriteIcon: "/img/vector-16.svg",
    cartIcon: "/img/component-2-15.svg",
    verifiedIcon: "/img/component-2-14.svg",
  },
  {
    id: 5,
    title: "The Smiths Record Sticker",
    artist: "Nowruz",
    price: "$2.43",
    originalPrice: "$3.24",
    discount: "25% off",
    image:
      "/img/item-preview-the-smiths-record-designed-and-sold-by-nowruz.png",
    hasVerifiedBadge: false,
    favoriteIcon: "/img/vector-20.svg",
    cartIcon: "/img/component-2-20.svg",
  },
  {
    id: 6,
    title: "limp bizkit rapcore logo Sticker",
    artist: "IsacLangosh",
    price: "$2.24",
    originalPrice: "$2.99",
    discount: "25% off",
    image:
      "/img/item-preview-limp-bizkit-rapcore-logo-designed-and-sold-by-isac.png",
    hasVerifiedBadge: false,
    favoriteIcon: "/img/vector-20.svg",
    cartIcon: "/img/component-2-20.svg",
  },
  {
    id: 7,
    title: "FRANK OCEAN Sticker",
    artist: "vntonb",
    price: "$2.52",
    originalPrice: "$3.36",
    discount: "25% off",
    image: "/img/item-preview-frank-ocean-designed-and-sold-by-vntonb.png",
    hasVerifiedBadge: true,
    favoriteIcon: "/img/vector-20.svg",
    cartIcon: "/img/component-2-20.svg",
    verifiedIcon: "/img/component-2-18.svg",
  },
  {
    id: 8,
    title: "Ron Approves Sticker",
    artist: "parksandwreck",
    price: "$2.80",
    originalPrice: "$3.74",
    discount: "25% off",
    image:
      "/img/item-preview-ron-approves-designed-and-sold-by-parksandwreck.png",
    hasVerifiedBadge: false,
    favoriteIcon: "/img/vector-20.svg",
    cartIcon: "/img/component-2-20.svg",
  },
];

const categoryTags = [
  "Music",
  "Rock",
  "Metal",
  "Punk",
  "Indie",
  "Album",
  "Alternative",
  "Vintage",
  "Emo",
  "Logo",
  "Bands",
  "Guitar",
];

const features = [
  {
    icon: "/img/component-2-25.svg",
    title: "Worldwide Shipping",
    description: ["Available as standard or express", "delivery"],
    linkText: "Learn more",
  },
  {
    icon: "/img/component-2-26.svg",
    title: "Secure Payments",
    description: ["100% Secure Payment with 256-bit", "SSL encryption"],
    linkText: "Learn more",
  },
  {
    icon: "/img/component-2-27.svg",
    title: "Free Return",
    description: ["Exchange or money back guarantee", "for all orders"],
    linkText: "Learn more",
  },
  {
    icon: "/img/component-2-28.svg",
    title: "Local Support",
    description: ["24/7 Dedicated support"],
    linkText: "Learn more",
  },
];

const navigationItems = [
  { name: "Explore", hasDropdown: true },
  { name: "Stickerverse", hasNew: true, hasDropdown: true },
  { name: "Custom Stickers", hasDropdown: true },
  { name: "Transfer Decals", hasDropdown: true },
  { name: "Sticker Packs", hasDropdown: true },
];

export const StickerGridSection = (): JSX.Element => {
  return (
    <div className="flex flex-col w-[1377px] items-start pt-0 pb-0.5 px-0 relative flex-[0_0_auto] bg-white border-b-2 [border-bottom-style:solid] border-[#f2f2f6]">
      <div className="flex w-[1376px] h-[1685px] flex-col items-start relative">
        <div className="flex flex-col items-start px-0 py-4 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex-col items-start self-stretch w-full flex-[0_0_auto] flex relative">
            <h1 className="self-stretch font-www-redbubble-com-semantic-heading-1 font-[number:var(--www-redbubble-com-semantic-heading-1-font-weight)] text-[length:var(--www-redbubble-com-semantic-heading-1-font-size)] leading-[var(--www-redbubble-com-semantic-heading-1-line-height)] relative flex items-center justify-center mt-[-1.00px] text-[#19124f] tracking-[var(--www-redbubble-com-semantic-heading-1-letter-spacing)] [font-style:var(--www-redbubble-com-semantic-heading-1-font-style)]">
              All Stickers
            </h1>
          </div>
        </div>

        <div className="flex flex-col items-start pt-0 pb-4 px-0 relative self-stretch w-full flex-[0_0_auto]">
          <div className="pt-0 pb-4 px-0 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative self-stretch w-full h-[34px] overflow-hidden overflow-x-scroll">
              <div className="inline-flex max-w-[1376px] h-[34px] items-center justify-center absolute top-[calc(50.00%_-_17px)] left-0">
                <div className="relative w-fit [font-family:'Roboto',Helvetica] font-semibold text-[#757195] text-base text-center leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap">
                  Related Topics:
                </div>
              </div>

              {relatedTopics.map((topic, index) => (
                <div
                  key={index}
                  className="inline-flex flex-col items-start absolute top-[calc(50.00%_-_17px)]"
                  style={{ left: `${128 + index * 136}px` }}
                >
                  <button className="inline-flex h-[34px] items-center justify-center px-4 py-0 relative bg-[#755eed] rounded-lg">
                    <div className="inline-flex flex-col max-w-32 items-start relative flex-[0_0_auto]">
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-white text-base leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap">
                        {topic}
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start pt-0 pb-4 px-0 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative w-[372.41px] h-10">
              <div className="inline-flex flex-col items-start pl-0 pr-3 py-0 absolute -top-1.5 left-0">
                <button className="all-[unset] box-border relative bg-[#e9e9f099] inline-flex h-10 items-center justify-center px-4 py-0 rounded-[1646px] overflow-hidden">
                  <div className="inline-flex flex-col items-start pl-0 pr-2 py-0 relative flex-[0_0_auto]">
                    <img
                      className="relative w-4 h-4"
                      alt="Filter icon"
                      src="/img/component-2-8.svg"
                    />
                  </div>

                  <div className="[font-family:'Roboto',Helvetica] font-semibold text-base text-center relative flex items-center justify-center w-fit text-[#19124f] tracking-[0] leading-[26px] whitespace-nowrap">
                    All Stickers
                  </div>
                </button>
              </div>

              <div className="inline-flex flex-col items-start absolute top-[calc(50.00%_-_20px)] left-[282px]">
                <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-base tracking-[0] leading-[26px] whitespace-nowrap">
                  1000+ items
                </div>
              </div>

              <button className="all-[unset] box-border absolute top-[calc(50.00%_-_26px)] left-[153px] inline-flex h-10 items-center justify-center px-4 py-0 rounded-[1646px] overflow-hidden">
                <div className="inline-flex flex-col items-start pl-0 pr-2 py-0 relative flex-[0_0_auto]">
                  <img
                    className="relative w-4 h-4"
                    alt="Filter icon"
                    src="/img/component-2-9.svg"
                  />
                </div>

                <div className="relative flex items-center justify-center w-fit [font-family:'Roboto',Helvetica] font-semibold text-[#19124f] text-base text-center tracking-[0] leading-[26px] whitespace-nowrap">
                  Filters (2)
                </div>
              </button>
            </div>

            <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
              <button className="gap-[8.53e-14px] relative bg-[#e9e9f099] inline-flex h-10 items-center justify-center px-4 py-0 rounded-[1646px] overflow-hidden">
                <div className="relative flex items-center justify-center w-fit z-[1] [font-family:'Roboto',Helvetica] font-semibold text-[#19124f] text-base text-center tracking-[0] leading-[26px] whitespace-nowrap">
                  Most Relevant
                </div>

                <div className="inline-flex flex-col items-start pl-2 pr-0 py-0 relative flex-[0_0_auto] z-0">
                  <img
                    className="relative w-4 h-4"
                    alt="Sort dropdown"
                    src="/img/component-2-10.svg"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start pt-0 pb-4 px-0 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex flex-col items-start p-4 relative self-stretch w-full flex-[0_0_auto] bg-[#f2f2f6] rounded overflow-hidden">
            <div className="flex flex-wrap items-center justify-center gap-[0px_0px] relative self-stretch w-full flex-[0_0_auto]">
              <div className="inline-flex flex-col min-w-[213.07px] max-w-[1344px] items-start relative flex-[0_0_auto]">
                <p className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-semantic-strong font-[number:var(--www-redbubble-com-semantic-strong-font-weight)] text-[#36139a] text-[length:var(--www-redbubble-com-semantic-strong-font-size)] tracking-[var(--www-redbubble-com-semantic-strong-letter-spacing)] leading-[var(--www-redbubble-com-semantic-strong-line-height)] whitespace-nowrap [font-style:var(--www-redbubble-com-semantic-strong-font-style)]">
                  Buy any 10 and get 40% off.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col max-w-[1440px] items-start pt-2 pb-4 px-0 relative w-full flex-[0_0_auto]">
          <img
            className="relative self-stretch w-full h-96"
            alt="Generated design"
            src="/img/generated-design.svg"
          />

          <div className="flex flex-wrap max-w-[1440px] items-start gap-[15px_24px] relative w-full flex-[0_0_auto]">
            {stickerProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col w-[326px] items-start pt-0 pb-0.5 px-0 relative"
              >
                <div className="flex flex-col items-start gap-[5.68e-14px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded overflow-hidden">
                  <div className="flex items-start justify-center relative self-stretch w-full flex-[0_0_auto] rounded-lg overflow-hidden">
                    <div
                      className="relative flex-1 max-w-[326px] grow h-[358.59px] bg-cover bg-[50%_50%]"
                      style={{ backgroundImage: `url(${product.image})` }}
                    />
                  </div>

                  <div className="flex flex-col items-start gap-3 px-0 py-3 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="flex items-start justify-between pl-0 pr-3 py-0 relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex flex-col items-start pl-0 pr-3 py-0 relative flex-[0_0_auto]">
                        <div className="flex flex-col items-start relative w-full flex-[0_0_auto]">
                          <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#19124f] text-sm tracking-[0] leading-[19px] whitespace-nowrap">
                            {product.title}
                          </h3>
                        </div>

                        <div className="flex flex-col items-start relative w-full flex-[0_0_auto]">
                          {product.hasVerifiedBadge ? (
                            <div className="inline-flex items-start relative flex-[0_0_auto]">
                              <div className="inline-flex flex-col items-start relative flex-[0_0_auto] self-stretch">
                                <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#19124f] text-sm tracking-[0] leading-[14px] whitespace-nowrap">
                                  {product.artist}
                                </div>
                              </div>
                              <div className="inline-flex flex-col items-start justify-center pl-[2.4px] pr-0 py-0 relative self-stretch flex-[0_0_auto]">
                                <div className="inline-flex h-4 items-start relative">
                                  <img
                                    className="relative w-4 h-4"
                                    alt="Verified badge"
                                    src={product.verifiedIcon}
                                  />
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
                              {product.artist}
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        className="inline-flex flex-col items-start pt-0 pb-[7px] px-0 relative flex-[0_0_auto]"
                        aria-label="Add to favorites"
                      >
                        <div className="inline-flex items-center justify-center relative flex-[0_0_auto] rounded">
                          <div className="relative w-8 h-8">
                            <div className="flex flex-col w-full items-start absolute top-0.5 left-0">
                              <div className="relative self-stretch w-full h-[29px]">
                                <img
                                  className="absolute w-[75.00%] h-[72.41%] top-[10.84%] left-[9.78%]"
                                  alt="Favorite"
                                  src={product.favoriteIcon}
                                />
                              </div>
                            </div>

                            <img
                              className="absolute w-[250.00%] h-[250.00%] top-[-75.00%] left-[-75.00%]"
                              alt=""
                              src="/img/image-11.png"
                            />
                          </div>
                        </div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pl-0 pr-3 py-0 relative self-stretch w-full flex-[0_0_auto]">
                      <div className="inline-flex flex-col items-start pl-0 pr-3 py-0 relative flex-[0_0_auto]">
                        <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                          <div className="inline-flex items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
                            <div className="inline-flex flex-col items-start relative flex-[0_0_auto] self-stretch">
                              <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#5137d7] text-base tracking-[0] leading-[17px] whitespace-nowrap">
                                {product.price}
                              </div>
                            </div>
                          </div>

                          <div className="inline-flex flex-col items-start pt-[1.75px] pb-[0.25px] px-0 relative flex-[0_0_auto]">
                            <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
                              <span className="line-through font-www-redbubble-com-semantic-del-strikethrough [font-style:var(--www-redbubble-com-semantic-del-strikethrough-font-style)] font-[number:var(--www-redbubble-com-semantic-del-strikethrough-font-weight)] tracking-[var(--www-redbubble-com-semantic-del-strikethrough-letter-spacing)] leading-[var(--www-redbubble-com-semantic-del-strikethrough-line-height)] text-[length:var(--www-redbubble-com-semantic-del-strikethrough-font-size)]">
                                {product.originalPrice}
                              </span>

                              <span className="font-www-redbubble-com-semantic-del font-[number:var(--www-redbubble-com-semantic-del-font-weight)] text-[#757195] text-[length:var(--www-redbubble-com-semantic-del-font-size)] tracking-[var(--www-redbubble-com-semantic-del-letter-spacing)] leading-[var(--www-redbubble-com-semantic-del-line-height)] [font-style:var(--www-redbubble-com-semantic-del-font-style)]">
                                {" "}
                                ({product.discount})
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <button
                        className="flex w-8 h-8 items-center justify-center p-0.5 relative bg-white rounded-2xl overflow-hidden border-2 border-solid border-[#9695a8]"
                        aria-label="Add to cart"
                      >
                        <div className="inline-flex items-start relative flex-[0_0_auto]">
                          <img
                            className="relative w-4 h-4"
                            alt="Add to cart"
                            src={product.cartIcon}
                          />
                        </div>

                        <div className="absolute w-[calc(100%_-_4px)] h-[calc(100%_-_4px)] top-0.5 left-0.5 bg-[#1a12390d] opacity-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <nav
          className="pt-0 pb-4 px-0 self-stretch w-full flex-[0_0_auto] mb-[-15.19px] flex flex-col items-start relative"
          aria-label="Pagination"
        >
          <div className="flex items-center justify-end relative self-stretch w-full flex-[0_0_auto]">
            <div className="inline-flex flex-col items-start pl-0 pr-2 py-0 relative flex-[0_0_auto]">
              <button
                className="inline-flex items-center justify-center relative flex-[0_0_auto]"
                disabled
              >
                <div className="flex flex-col w-4 h-4 items-start relative">
                  <img
                    className="relative w-4 h-4"
                    alt="Previous page"
                    src="/img/component-2-21.svg"
                  />
                </div>

                <div className="inline-flex flex-col max-w-[71.5px] items-start relative flex-[0_0_auto]">
                  <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#9695a8] text-sm tracking-[0] leading-6 whitespace-nowrap">
                    Previous
                  </div>
                </div>
              </button>
            </div>

            <div className="inline-flex items-start justify-center relative flex-[0_0_auto]">
              <button
                className="w-9 h-9 justify-center pl-[1.5px] pr-[0.5px] py-[13px] bg-[#07002f] rounded-[4px_0px_0px_4px] border-t [border-top-style:solid] border-b [border-bottom-style:solid] border-l [border-left-style:solid] flex items-center relative"
                aria-current="page"
              >
                <div className="inline-flex flex-col max-w-9 items-center relative flex-[0_0_auto] mt-[-4.50px] mb-[-4.50px]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base text-center leading-[normal] flex items-center justify-center tracking-[0] whitespace-nowrap">
                    1
                  </div>
                </div>
              </button>

              <button className="w-9 h-9 justify-center px-[0.5px] py-[13px] bg-white border-t [border-top-style:solid] border-b [border-bottom-style:solid] border-[#d6dadf] flex items-center relative">
                <div className="inline-flex flex-col max-w-9 items-center relative flex-[0_0_auto] mt-[-4.50px] mb-[-4.50px]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#19124f] text-base text-center leading-[normal] flex items-center justify-center tracking-[0] whitespace-nowrap">
                    2
                  </div>
                </div>
              </button>

              <button className="flex w-9 h-9 items-center justify-center pl-[1.5px] pr-[0.5px] py-[13px] relative bg-white border-t [border-top-style:solid] border-b [border-bottom-style:solid] border-l [border-left-style:solid] border-[#d6dadf]">
                <div className="inline-flex flex-col max-w-9 items-center relative flex-[0_0_auto] mt-[-4.50px] mb-[-4.50px]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#19124f] text-base text-center leading-[normal] flex items-center justify-center tracking-[0] whitespace-nowrap">
                    3
                  </div>
                </div>
              </button>

              <div className="flex w-9 h-9 items-center justify-center pl-[1.5px] pr-[0.5px] py-[13px] relative bg-white border-t [border-top-style:solid] border-b [border-bottom-style:solid] border-l [border-left-style:solid] border-[#d6dadf]">
                <div className="flex flex-col w-4 h-4 items-start relative mt-[-3.00px] mb-[-3.00px]">
                  <img
                    className="relative w-4 h-4"
                    alt="More pages"
                    src="/img/component-2-22.svg"
                  />
                </div>
              </div>

              <button className="w-9 h-9 justify-center px-[1.5px] py-[13px] bg-white rounded-[0px_4px_4px_0px] border border-solid border-[#d6dadf] flex items-center relative">
                <div className="inline-flex flex-col max-w-9 items-center relative flex-[0_0_auto] mt-[-4.00px] mb-[-4.00px]">
                  <div className="relative w-fit mt-[-1.00px] font-www-redbubble-com-roboto-regular font-[number:var(--www-redbubble-com-roboto-regular-font-weight)] text-[#19124f] text-[length:var(--www-redbubble-com-roboto-regular-font-size)] text-center leading-[var(--www-redbubble-com-roboto-regular-line-height)] flex items-center justify-center tracking-[var(--www-redbubble-com-roboto-regular-letter-spacing)] whitespace-nowrap [font-style:var(--www-redbubble-com-roboto-regular-font-style)]">
                    10
                  </div>
                </div>
              </button>
            </div>

            <div className="inline-flex flex-col items-start pl-2 pr-0 py-0 relative flex-[0_0_auto]">
              <button className="inline-flex items-center justify-center gap-[4.62e-14px] relative flex-[0_0_auto]">
                <div className="inline-flex flex-col max-w-[45.95px] items-start relative flex-[0_0_auto]">
                  <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#19124f] text-sm tracking-[0] leading-6 whitespace-nowrap">
                    Next
                  </div>
                </div>

                <div className="flex flex-col w-4 h-4 items-start relative">
                  <img
                    className="relative w-4 h-4"
                    alt="Next page"
                    src="/img/component-2-23.svg"
                  />
                </div>
              </button>
            </div>
          </div>
        </nav>

        <div className="flex flex-col items-start pt-0 pb-4 px-0 relative self-stretch w-full flex-[0_0_auto] mb-[-73.19px]">
          <div className="relative self-stretch w-full h-[42px]">
            <div className="inline-flex items-center justify-center pl-0 pr-3 py-2 absolute -top-1.5 left-0">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#19124f] text-base text-center leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap">
                Sticker
              </div>
            </div>

            <img
              className="absolute top-2 left-[65px] w-4 h-4"
              alt="Breadcrumb separator"
              src="/img/component-2-24.svg"
            />

            <div className="px-3 py-2 absolute -top-1.5 left-[81px] inline-flex items-center justify-center">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#19124f] text-base text-center leading-[26px] flex items-center justify-center tracking-[0] whitespace-nowrap">
                Band
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col max-w-[1440px] items-start pt-0 pb-3 px-0 relative w-full flex-[0_0_auto] mb-[-133.19px]">
          <div className="relative max-w-[1440px] w-full h-12">
            <p className="absolute top-[-7px] left-0 w-[953px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
              Quality kiss-cut, vinyl or holographic film decal stickers.
              Removable without ripping or leaving residue and water-resistant.
              Perfect for phone cases,
            </p>

            <div className="inline-flex items-start absolute top-[-7px] left-[952px]">
              <a
                href="#"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-roboto-regular-underline font-[number:var(--www-redbubble-com-roboto-regular-underline-font-weight)] text-[#757195] text-[length:var(--www-redbubble-com-roboto-regular-underline-font-size)] tracking-[var(--www-redbubble-com-roboto-regular-underline-letter-spacing)] leading-[var(--www-redbubble-com-roboto-regular-underline-line-height)] underline whitespace-nowrap [font-style:var(--www-redbubble-com-roboto-regular-underline-font-style)]"
              >
                laptops
              </a>
            </div>

            <p className="absolute top-[-7px] left-[1000px] w-[307px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
              , journals, guitars, refrigerators, windows, walls,
            </p>

            <div className="absolute top-[17px] left-0 w-[87px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
              skateboards,
            </div>

            <div className="left-[87px] inline-flex items-start absolute top-[17px]">
              <a
                href="#"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-roboto-regular-underline font-[number:var(--www-redbubble-com-roboto-regular-underline-font-weight)] text-[#757195] text-[length:var(--www-redbubble-com-roboto-regular-underline-font-size)] tracking-[var(--www-redbubble-com-roboto-regular-underline-letter-spacing)] leading-[var(--www-redbubble-com-roboto-regular-underline-line-height)] underline whitespace-nowrap [font-style:var(--www-redbubble-com-roboto-regular-underline-font-style)]"
              >
                cars
              </a>
            </div>

            <div className="absolute top-[17px] left-[114px] w-[73px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
              , bumpers,
            </div>

            <div className="left-[187px] inline-flex items-start absolute top-[17px]">
              <a
                href="#"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-roboto-regular-underline font-[number:var(--www-redbubble-com-roboto-regular-underline-font-weight)] text-[#757195] text-[length:var(--www-redbubble-com-roboto-regular-underline-font-size)] tracking-[var(--www-redbubble-com-roboto-regular-underline-letter-spacing)] leading-[var(--www-redbubble-com-roboto-regular-underline-line-height)] underline whitespace-nowrap [font-style:var(--www-redbubble-com-roboto-regular-underline-font-style)]"
              >
                helmets
              </a>
            </div>

            <div className="absolute top-[17px] left-[238px] w-[100px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
              , water bottles,
            </div>

            <div className="left-[338px] inline-flex items-start absolute top-[17px]">
              <a
                href="#"
                className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-redbubble-com-roboto-regular-underline font-[number:var(--www-redbubble-com-roboto-regular-underline-font-weight)] text-[#757195] text-[length:var(--www-redbubble-com-roboto-regular-underline-font-size)] tracking-[var(--www-redbubble-com-roboto-regular-underline-letter-spacing)] leading-[var(--www-redbubble-com-roboto-regular-underline-line-height)] underline whitespace-nowrap [font-style:var(--www-redbubble-com-roboto-regular-underline-font-style)]"
              >
                hydro flasks
              </a>
            </div>

            <p className="absolute top-[17px] left-[416px] w-[753px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#757195] text-sm tracking-[0] leading-6 whitespace-nowrap">
              , computers, or whatever needs a dose of originality. Available in
              white, transparent, or holographic. 4 sizes available.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start pt-0 pb-6 px-0 relative self-stretch w-full flex-[0_0_auto] mb-[-199.19px]">
          <div className="flex h-[42px] items-start gap-[0px_0px] pt-2 pb-0 px-0 relative self-stretch w-full overflow-scroll">
            {categoryTags.map((tag, index) => (
              <div
                key={index}
                className="inline-flex flex-col h-[34px] items-start justify-center pl-0 pr-4 pt-0 pb-2 relative flex-[0_0_auto]"
              >
                <div className="inline-flex flex-col h-[26px] items-start pt-0.5 pb-0 px-0 relative">
                  <div className="relative flex-[0_0_auto] inline-flex items-center justify-center">
                    <a
                      href="#"
                      className="relative w-fit mt-[-1.00px] font-www-redbubble-com-roboto-semibold font-[number:var(--www-redbubble-com-roboto-semibold-font-weight)] text-[#757195] text-[length:var(--www-redbubble-com-roboto-semibold-font-size)] text-center leading-[var(--www-redbubble-com-roboto-semibold-line-height)] flex items-center justify-center tracking-[var(--www-redbubble-com-roboto-semibold-letter-spacing)] whitespace-nowrap [font-style:var(--www-redbubble-com-roboto-semibold-font-style)]"
                    >
                      {tag}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col h-[17px] items-start pt-0 pb-4 px-0 relative self-stretch w-full mb-[-216.19px]">
          <div className="relative self-stretch w-full h-px bg-[#d6dadf]" />
        </div>

        <section className="flex-col px-0 py-4 mb-[-384.19px] flex items-start relative self-stretch w-full flex-[0_0_auto]">
          <div className="justify-center gap-8 p-4 flex items-start relative self-stretch w-full flex-[0_0_auto]">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex w-[312px] items-start relative self-stretch"
              >
                <div className="inline-flex flex-col items-start justify-center pl-0 pr-4 py-0 relative self-stretch flex-[0_0_auto]">
                  <div className="inline-flex h-[104px] items-start relative">
                    <div className="flex flex-col w-16 h-16 items-start p-2 relative">
                      <div className="relative self-stretch w-full h-12 overflow-hidden">
                        <div className="flex flex-col max-w-[1728px] w-[1728px] max-h-[823px] h-[823px] items-start relative top-[calc(50.00%_-_30px)] left-[calc(50.00%_-_24px)]">
                          <div className="flex flex-col w-12 h-12 items-center justify-center relative">
                            <img
                              className="relative w-[47.5px] h-[41.5px]"
                              alt={feature.title}
                              src={feature.icon}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="inline-flex flex-col items-start relative self-stretch flex-[0_0_auto]">
                  <div className="flex flex-col items-start pt-[1.75px] pb-[0.25px] px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <h3 className="items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#19124f] text-sm tracking-[0] leading-6 whitespace-nowrap flex relative">
                      {feature.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start pt-[1.75px] pb-[0.25px] px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="inline-flex flex-col max-w-[232px] items-start gap-0.5 relative flex-[0_0_auto]">
                      {feature.description.map((line, lineIndex) => (
                        <p
                          key={lineIndex}
                          className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#19124f] text-sm tracking-[0] leading-6 whitespace-nowrap"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-start pt-0.5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="inline-flex items-center justify-center relative flex-[0_0_auto]">
                      <div className="inline-flex flex-col max-w-[76.16px] items-start relative flex-[0_0_auto]">
                        <a
                          href="#"
                          className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#ff596f] text-sm tracking-[0] leading-6 whitespace-nowrap"
                        >
                          {feature.linkText}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <nav className="flex-col gap-2.5 flex items-start relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex w-[1713px] h-14 items-center justify-center gap-[61.6px] pl-0 pr-[0.04px] py-0 relative mr-[-336.00px]">
          {navigationItems.map((item, index) => (
            <div
              key={index}
              className="inline-flex flex-col items-start justify-center pl-0 pr-4 py-0 relative self-stretch flex-[0_0_auto]"
            >
              <div className="inline-flex flex-col h-14 items-start justify-center relative">
                <div className="flex items-center px-0 py-4 relative self-stretch w-full flex-[0_0_auto]">
                  <a
                    href="#"
                    className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#19124f] text-[15.4px] tracking-[0] leading-5 whitespace-nowrap"
                  >
                    {item.name}
                  </a>

                  {item.hasNew && (
                    <div className="inline-flex flex-col items-start pl-2 pr-0 py-0 relative flex-[0_0_auto]">
                      <div className="inline-flex items-center relative flex-[0_0_auto]">
                        <div className="inline-flex h-6 items-center px-2 py-0 relative flex-[0_0_auto] bg-[#755eed] rounded">
                          <div className="inline-flex flex-col max-w-[41.05px] items-start relative flex-[0_0_auto]">
                            <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                              <div className="items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-white text-[11.6px] tracking-[0] leading-4 whitespace-nowrap relative flex">
                                New
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {item.hasDropdown && (
                  <div className="inline-flex flex-col min-w-52 h-[507.14%] items-start justify-center pt-4 pb-0 px-0 absolute top-full left-0 opacity-0">
                    <div className="inline-flex flex-col items-start relative flex-1 grow bg-white rounded overflow-hidden shadow-[0px_6px_30px_5px_#0000001a,0px_16px_24px_2px_#00000024,0px_8px_10px_-5px_#00000033]">
                      <div className="inline-flex flex-col min-w-52 items-start px-0 py-2 relative flex-[0_0_auto] opacity-0">
                        <div className="px-6 py-2 self-stretch w-full flex-[0_0_auto] flex items-center relative">
                          <a
                            href="#"
                            className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#19124f] text-[15.4px] tracking-[0] leading-[26px] whitespace-nowrap"
                          >
                            For You
                          </a>
                        </div>

                        <div className="px-6 py-2 self-stretch w-full flex-[0_0_auto] flex items-center relative">
                          <a
                            href="#"
                            className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#19124f] text-[15.4px] tracking-[0] leading-[26px] whitespace-nowrap"
                          >
                            Funny T-Shirts
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
};
