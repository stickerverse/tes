import React from "react";
import { Link } from "react-router-dom";

const stickerProducts = [
  {
    id: 1,
    image: "/img/custom-instagram-username-stickers-decals-2.png",
    title: "Custom Instagram Username Stickers / Decals",
    link: "/thestickerverseu46comu47socialmedia",
    hasLink: true,
  },
  {
    id: 2,
    image: "/img/custom-instagram-social-stickers-decals-color-logo-1.png",
    title: "Custom Instagram Social Stickers / Decals - Color Logo",
    hasLink: false,
  },
  {
    id: 3,
    image: "/img/custom-text-vinyl-lettering-stickers-decals-1.png",
    title: "Custom Text Vinyl Lettering Stickers / Decals",
    hasLink: false,
  },
  {
    id: 4,
    image: "/img/custom-text-windshield-banners-stickers-decals.png",
    title: "Create Custom Text Windshield Banners / Stickers / Decals",
    hasLink: false,
  },
  {
    id: 5,
    image: "/img/custom-youtube-username-stickers-decals-color-logo.png",
    title: "Custom Youtube Username Stickers / Decals - Color Logo",
    hasLink: false,
  },
  {
    id: 6,
    image: "/img/custom-snapchat-username-stickers-decals.png",
    title: "Custom Snapchat Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 7,
    image: "/img/custom-youtube-username-stickers-decals.png",
    title: "Custom Youtube Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 8,
    image: "/img/custom-facebook-username-stickers-decals.png",
    title: "Custom Facebook Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 9,
    image: "/img/custom-instagram-username-stickers-decals-2.png",
    title: "Custom Instagram Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 10,
    image: "/img/custom-tik-tok-username-stickers-decals-color-logo.png",
    title: "Custom Tik Tok Username Stickers / Decals - Color Logo",
    hasLink: false,
  },
  {
    id: 11,
    image: "/img/custom-snapchat-username-stickers-decals-color-logo.png",
    title: "Custom Snapchat Username Stickers / Decals - Color Logo",
    hasLink: false,
  },
  {
    id: 12,
    image: "/img/custom-tik-tok-username-stickers-decals.png",
    title: "Custom Tik Tok Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 13,
    image: "/img/custom-facebook-username-stickers-decals-color-logo.png",
    title: "Custom Facebook Username Stickers / Decals - Color Logo",
    hasLink: false,
  },
  {
    id: 14,
    image: "/img/custom-foreign-text-lettering-stickers-decals.png",
    title: "Custom Foreign Text Lettering Stickers / Decals",
    hasLink: false,
  },
  {
    id: 15,
    image: "/img/custom-youtube-username-stickers-decals-1.png",
    title: "Custom Youtube Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 16,
    image: "/img/custom-canadian-flag-name-stickers-decals.png",
    title: "Custom Canadian Flag Name Stickers / Decals",
    hasLink: false,
  },
  {
    id: 17,
    image: "/img/custom-twitch-username-stickers-decals.png",
    title: "Custom Twitch Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 18,
    image: "/img/custom-phone-number-stickers-decals.png",
    title: "Custom Phone Number Stickers / Decals",
    hasLink: false,
    hasSpecialLayout: true,
  },
  {
    id: 19,
    image: "/img/custom-stickers-for-cars-lettering.png",
    title: "Custom Stickers for Cars Lettering",
    hasLink: false,
    hasSpecialLayout: true,
  },
  {
    id: 20,
    image: "/img/custom-x-formerly-twitter-username-stickers-decals.png",
    title: "Custom X (Formerly Twitter) Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 21,
    image: "/img/custom-spotify-username-stickers-decals-color-logo.png",
    title: "Custom Spotify Username Stickers / Decals",
    hasLink: false,
  },
  {
    id: 22,
    image: "/img/custom-social-media-stickers.png",
    title: "Custom Social Media Stickers",
    hasLink: false,
    hasSpecialLayout: true,
  },
  {
    id: 23,
    image: "/img/custom-text-windshield-banners-stickers-decals.png",
    title: "Custom Text Windshield Banners / Stickers / Decals",
    hasLink: false,
  },
  {
    id: 24,
    image: "/img/custom-onlyfans-social-stickers-decals-color-logo.png",
    title: "Custom OnlyFans Social Stickers / Decals - Color Logo",
    hasLink: false,
  },
  {
    id: 25,
    image: "/img/american-flag-custom-text-stickers-decals.png",
    title: "American Flag Custom Text Stickers / Decals",
    hasLink: false,
  },
  {
    id: 26,
    image: "/img/uk-flag-custom-text-stickers-decals.png",
    title: "UK Flag Custom Text Stickers / Decals",
    hasLink: false,
    hasSpecialLayout: true,
  },
  {
    id: 27,
    image: "/img/custom-spotify-username-stickers-decals-color-logo.png",
    title: "Custom Spotify Username Stickers / Decals - Color Logo",
    hasLink: false,
  },
];

const ProductCard = ({ product, leftPosition, topPosition }) => {
  const cardContent = (
    <article className="flex flex-col items-start gap-6 p-[9px] relative self-stretch w-full flex-[0_0_auto] bg-white rounded-[14px] overflow-hidden border border-solid border-neutral-200 shadow-[0px_1px_2px_-1px_#0000001a,0px_1px_3px_#0000001a]">
      <div className="relative self-stretch w-full h-[270px] z-[1]">
        <div
          className="h-full rounded-[14px] bg-cover bg-[50%_50%]"
          style={{ backgroundImage: `url(${product.image})` }}
          role="img"
          aria-label={product.title}
        />
      </div>

      <div
        className={`flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] z-0 ${product.hasSpecialLayout ? "min-h-5 justify-end pt-5 pb-0 px-0 flex-1 grow" : ""}`}
      >
        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
          <div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
            <h3 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-neutral-950 text-sm text-center tracking-[0] leading-5">
              {product.title.includes("\n")
                ? product.title.split("\n").map((line, index) => (
                    <React.Fragment key={index}>
                      {line}
                      {index < product.title.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))
                : product.title
                    .replace(" / ", " /\n")
                    .split("\n")
                    .map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        {index <
                          product.title.replace(" / ", " /\n").split("\n")
                            .length -
                            1 && <br />}
                      </React.Fragment>
                    ))}
            </h3>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <div
      className="flex flex-col w-[calc(100%_-_912px)] items-start absolute"
      style={{ top: `${topPosition}px`, left: `${leftPosition}px` }}
    >
      {product.hasLink ? (
        <Link to={product.link} className="block w-full">
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </div>
  );
};

export const MainContentSection = (): JSX.Element => {
  const positions = [
    { left: 0, top: 0 },
    { left: 304, top: 0 },
    { left: 608, top: 0 },
    { left: 912, top: 0 },
    { left: 0, top: 368 },
    { left: 304, top: 368 },
    { left: 608, top: 368 },
    { left: 912, top: 368 },
    { left: 0, top: 736 },
    { left: 304, top: 736 },
    { left: 608, top: 736 },
    { left: 912, top: 736 },
    { left: 0, top: 1104 },
    { left: 304, top: 1104 },
    { left: 608, top: 1104 },
    { left: 912, top: 1104 },
    { left: 0, top: 1472 },
    { left: 304, top: 1472 },
    { left: 608, top: 1472 },
    { left: 912, top: 1472 },
    { left: 0, top: 1840 },
    { left: 304, top: 1840 },
    { left: 608, top: 1840 },
    { left: 912, top: 1840 },
    { left: 0, top: 2208 },
    { left: 304, top: 2208 },
    { left: 608, top: 2208 },
  ];

  return (
    <section
      className="relative self-stretch w-full h-[2560px]"
      role="main"
      aria-label="Custom sticker products"
    >
      {stickerProducts.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          leftPosition={positions[index].left}
          topPosition={positions[index].top}
        />
      ))}
    </section>
  );
};
