import React from "react";

const reviewsData = [
  {
    id: 1,
    name: "Reannen A.",
    initial: "R",
    title: "Insta sticker",
    content: "Was exactly as described. Works for what we needed it for.",
    date: "09/26/25",
    rating: 5,
    verifiedBuyer: true,
    helpfulYes: 0,
    helpfulNo: 0,
  },
  {
    id: 2,
    name: "Kurt S.",
    initial: "K",
    title: "Decals",
    content: "Great business. Quick shipping. Super product.",
    date: "09/22/25",
    rating: 5,
    verifiedBuyer: true,
    reviewedProduct: "Custom Text Vinyl Lettering Stickers / Decals",
    helpfulYes: 0,
    helpfulNo: 0,
  },
  {
    id: 3,
    name: "Steve C.",
    initial: "S",
    title: "Top quality product",
    content: "Top quality product",
    date: "09/22/25",
    rating: 5,
    verifiedBuyer: true,
    helpfulYes: 0,
    helpfulNo: 0,
  },
  {
    id: 4,
    name: "Teanna M.",
    initial: "T",
    title: "Nice sticker!",
    content: "Great!!",
    date: "09/22/25",
    rating: 5,
    verifiedBuyer: true,
    helpfulYes: 0,
    helpfulNo: 0,
  },
  {
    id: 5,
    name: "Ken S.",
    initial: "K",
    title: "HaloCybertruck benefits from VinylStatus!",
    content:
      "The decal came out very nicely. It was easy to install and since applying it to the HaloCybertruck I've had more people connecting with us on Instagram.\nThank you for helping to make that happen!",
    date: "09/20/25",
    rating: 5,
    verifiedBuyer: true,
    helpfulYes: 0,
    helpfulNo: 0,
  },
];

const statsData = [
  {
    value: "4.9 / 5",
    label: "",
    showStars: true,
  },
  {
    value: "1983",
    label: "Total Reviews",
  },
  {
    value: "5",
    label: "Questions Asked",
  },
];

const paginationNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const PricingSection = (): JSX.Element => {
  const renderStars = (rating: number, size = "w-[17.5px] h-[17.5px]") => {
    return Array.from({ length: 5 }, (_, index) => (
      <div
        key={index}
        className="inline-flex flex-col items-start relative flex-[0_0_auto]"
      >
        <img
          className={`relative ${size}`}
          alt="Star"
          src={
            index < rating
              ? "/img/component-6-51.svg"
              : "/img/component-6-50.svg"
          }
        />
      </div>
    ));
  };

  const renderReview = (review: (typeof reviewsData)[0]) => (
    <div
      key={review.id}
      className="relative w-[1180px] h-[183.5px] border-t [border-top-style:solid] border-[#e3e3e3]"
    >
      <div className="flex flex-col w-[calc(100%_-_59px)] items-start absolute top-[90px] left-[59px]">
        <div className="items-start pt-0 pb-[5px] px-0 relative flex-[0_0_auto] flex flex-col">
          <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-bold text-[#6b6d76] text-base tracking-[0] leading-[17px] whitespace-nowrap">
            {review.title}
          </div>
        </div>

        <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
          <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-normal text-[#212121] text-base tracking-[0] leading-[17px]">
            {review.content}
          </p>
        </div>
      </div>

      <div className="absolute w-full top-[26px] left-0 h-[54px]">
        <div className="absolute w-[calc(100%_-_60px)] top-0 left-[60px] h-[54px]">
          <div className="inline-flex flex-col items-start pl-0 pr-2.5 pt-[7px] pb-[5px] absolute top-0.5 left-0">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              {renderStars(review.rating)}
            </div>
          </div>

          <div className="inline-flex flex-col items-start pl-0 pr-[5px] py-0 absolute top-9 left-0">
            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#f97805] text-[14.5px] tracking-[0] leading-[17px] whitespace-nowrap">
              {review.name}
            </div>
          </div>

          <div
            className="inline-flex flex-col items-start absolute bottom-0"
            style={{ left: `${review.name.length * 8 + 10}px` }}
          >
            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-normal text-[#212121] text-base tracking-[0] leading-[17px] whitespace-nowrap">
              Verified Buyer
            </div>
          </div>
        </div>

        <div className="flex flex-col w-[calc(100%_-_1130px)] items-start absolute top-14 left-[1130px]">
          <div className="relative flex items-center justify-center w-fit mt-[-1.00px] mr-[-1.03px] [font-family:'Open_Sans',Helvetica] font-normal text-[#212121] text-xs tracking-[0] leading-[17px] whitespace-nowrap">
            {review.date}
          </div>
        </div>

        <div className="absolute top-0 left-0 w-[45px] h-[45px] bg-[#212121] rounded-[22.5px]">
          <div className="flex flex-col min-w-[1728px] w-[3840.00%] items-center absolute top-[13px] left-[2.22%]">
            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-extrabold text-white text-xl text-center tracking-[0] leading-[17px] whitespace-nowrap">
              {review.initial}
            </div>
          </div>

          <div className="inline-flex flex-col items-start absolute top-7 left-[31px] bg-white rounded-[8.75px]">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <img
                className="relative w-[17.5px] h-[17.5px]"
                alt="Verified"
                src="/img/component-6-12.svg"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute w-[calc(100%_-_59px)] top-36 left-[59px] h-[18px]">
        <div className="flex flex-col w-[calc(100%_-_1044px)] items-start absolute -top-0.5 left-0">
          <div className="relative w-[76.91px] h-[21.5px]">
            <div className="inline-flex items-start absolute top-[3px] left-0">
              <img
                className="relative w-[17.5px] h-[17.5px]"
                alt="Share"
                src="/img/component-6-13.svg"
              />
            </div>

            <div className="absolute top-1 left-[22px] w-[35px] h-[17px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] whitespace-nowrap flex items-center justify-center [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
              Share
            </div>

            <div className="inline-flex items-start absolute top-2 left-[61px]">
              <img
                className="relative w-3 h-3"
                alt="Arrow"
                src="/img/component-6-14.svg"
              />
            </div>
          </div>
        </div>

        {review.reviewedProduct && (
          <div className="flex w-full items-start gap-2.5 pl-[76.91px] pr-[647.26px] py-0 absolute top-0 left-0">
            <div className="flex flex-col w-[98.84px] items-start relative">
              <div className="relative flex items-center justify-center w-fit mt-[-1.00px] mr-[-0.16px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#212121] text-[14.4px] tracking-[0] leading-[17px] whitespace-nowrap">
                Reviewed on:
              </div>
            </div>

            <div className="inline-flex items-start px-0 py-px relative flex-[0_0_auto]">
              <p className="relative w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#f97805] text-[12.4px] tracking-[0] leading-[17px] whitespace-nowrap flex items-center justify-center">
                {review.reviewedProduct}
              </p>
            </div>
          </div>
        )}

        <div className="absolute w-[calc(100%_-_882px)] top-[18px] left-[882px] h-[18px] flex">
          <div className="flex items-center justify-center mt-px w-[152.32px] h-[17px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
            Was This Review Helpful?
          </div>

          <div className="inline-flex w-[17.5px] h-[17.5px] relative ml-[13.8px] items-start">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <img
                className="relative w-[17.5px] h-[17.5px]"
                alt="Thumbs up"
                src="/img/component-6-15.svg"
              />
            </div>
          </div>

          <div className="mt-px w-[7.8px] h-[17px] ml-[4.1px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] flex items-center justify-center tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
            {review.helpfulYes}
          </div>

          <div className="inline-flex w-[17.5px] h-[17.5px] relative ml-[13.8px] items-start">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <img
                className="relative w-[17.5px] h-[17.5px]"
                alt="Thumbs down"
                src="/img/component-6-46.svg"
              />
            </div>
          </div>

          <div className="mt-px w-[7.8px] h-[17px] ml-[4.1px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] flex items-center justify-center tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
            {review.helpfulNo}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="absolute w-[calc(100%_-_513px)] top-[5050px] left-64 h-[1315px] flex flex-col">
      <div className="flex-1 max-h-12 relative w-[1200px] items-center flex flex-col">
        <p className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-5-title font-[number:var(--www-vinylstatus-com-semantic-heading-5-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-semantic-heading-5-title-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-5-title-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-5-title-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-heading-5-title-font-style)]">
          Reviews For Custom Printed Die Cut Stickers
        </p>
      </div>

      <div className="flex flex-1 max-h-[76.5px] relative mt-[35px] w-[1200px] items-start justify-center">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="inline-flex flex-col items-start px-9 py-0 relative self-stretch flex-[0_0_auto]"
          >
            <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-black text-[#212121] text-3xl text-center tracking-[0] leading-[45px] whitespace-nowrap flex items-center justify-center">
                {stat.value}
              </div>
            </div>

            {stat.showStars ? (
              <div className="flex items-start justify-center pt-[6.5px] pb-[5px] px-0 relative self-stretch w-full flex-[0_0_auto]">
                <div className="inline-flex items-start relative flex-[0_0_auto]">
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <div
                      key={starIndex}
                      className="inline-flex items-start relative flex-[0_0_auto]"
                    >
                      <img
                        className="relative w-5 h-5"
                        alt="Star"
                        src="/img/component-6-4.svg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              stat.label && (
                <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-lato-black font-[number:var(--www-vinylstatus-com-lato-black-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-lato-black-font-size)] text-center tracking-[var(--www-vinylstatus-com-lato-black-letter-spacing)] leading-[var(--www-vinylstatus-com-lato-black-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-lato-black-font-style)]">
                    {stat.label}
                  </div>
                </div>
              )
            )}
          </div>
        ))}
      </div>

      <div className="flex-1 max-h-[1155.5px] flex flex-col">
        <div className="ml-[137.9px] mr-[1062.1px] flex-1 max-h-px relative">
          <div className="flex flex-col w-[calc(100%_+_88px)] items-start absolute top-[15px] -left-32">
            <div className="relative w-fit mt-[-1.00px] mr-[-0.09px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#f97805] text-[14.5px] tracking-[0] leading-[17px] whitespace-nowrap flex items-center justify-center">
              Powered by
            </div>
          </div>

          <div className="flex flex-col w-[calc(100%_+_40px)] items-start px-[5px] py-2.5 absolute top-0 -left-10">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <img
                className="relative w-[30px] h-[30px]"
                alt="Logo"
                src="/img/component-6-5.svg"
              />
            </div>
          </div>
        </div>

        <div className="ml-2.5 mr-2.5 flex-1 max-h-[51px] mt-[49px] flex border-b [border-bottom-style:solid] border-[#e3e3e3]">
          <button className="all-[unset] box-border inline-flex w-[171.12px] h-[31px] relative items-center justify-center gap-[3.12px] px-[11px] py-1.5 bg-[#212121] rounded-[10px]">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <img
                className="relative w-[19px] h-[19px]"
                alt="Question icon"
                src="/img/component-6-6.svg"
              />
            </div>

            <div className="relative flex items-center justify-center w-fit font-www-vinylstatus-com-open-sans-extrabold-upper font-[number:var(--www-vinylstatus-com-open-sans-extrabold-upper-font-weight)] text-white text-[length:var(--www-vinylstatus-com-open-sans-extrabold-upper-font-size)] text-center tracking-[var(--www-vinylstatus-com-open-sans-extrabold-upper-letter-spacing)] leading-[var(--www-vinylstatus-com-open-sans-extrabold-upper-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-open-sans-extrabold-upper-font-style)]">
              ASK A QUESTION
            </div>
          </button>
        </div>

        <div className="flex ml-2.5 mr-[945.5px] flex-1 max-h-[30px] relative mt-[35px] w-[244.5px] items-start justify-center gap-[18px] pl-0 pr-[18px] pt-0 pb-1">
          <div className="flex flex-col w-[110.09px] items-start relative">
            <div className="flex min-w-5 items-start gap-[4.15px] pt-[0.25px] pb-[9.75px] px-0 relative self-stretch w-full flex-[0_0_auto] border-b-[3px] [border-bottom-style:solid] border-[#f97805]">
              <div className="relative flex items-center justify-center w-fit mt-[-3.00px] [font-family:'Open_Sans',Helvetica] font-bold text-[#f97805] text-base tracking-[0] leading-4 whitespace-nowrap">
                Reviews
              </div>

              <div className="relative w-fit mt-[-3.00px] mr-[-8.06px] [font-family:'Open_Sans',Helvetica] font-bold text-[#f97805] text-base tracking-[0] leading-4 whitespace-nowrap flex items-center justify-center">
                (1983)
              </div>
            </div>
          </div>

          <div className="flex flex-col w-[98.41px] items-start relative">
            <div className="flex min-w-5 max-w-[250px] items-start gap-[4.15px] pt-[0.25px] pb-[6.75px] px-0 flex-[0_0_auto] overflow-hidden relative w-full">
              <div className="[font-family:'Open_Sans',Helvetica] font-extrabold text-[#6b6d76] text-[14.5px] leading-4 relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[0] whitespace-nowrap">
                Questions
              </div>

              <div className="relative w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#6b6d76] text-[14.4px] tracking-[0] leading-4 whitespace-nowrap flex items-center justify-center">
                (5)
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-1 max-h-[989.5px] relative flex-col w-[1200px] items-center">
          {reviewsData.map(renderReview)}

          <div className="flex items-start justify-center pt-5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
            <div className="inline-flex flex-col items-start justify-center pl-0 pr-[30px] py-0 relative self-stretch flex-[0_0_auto]">
              <div className="inline-flex flex-col h-[17.5px] items-center relative">
                <div className="inline-flex items-start relative flex-[0_0_auto]">
                  <img
                    className="relative w-[17.5px] h-[17.5px]"
                    alt="Previous"
                    src="/img/component-6-57.svg"
                  />
                </div>
              </div>
            </div>

            {paginationNumbers.map((number, index) => (
              <div
                key={number}
                className="inline-flex flex-col items-start justify-center pl-0 pr-[15px] py-0 relative self-stretch flex-[0_0_auto]"
              >
                <div className="inline-flex flex-col h-[17.5px] items-center relative">
                  <div
                    className={`relative w-fit mt-[-1.00px] text-center tracking-[var(--www-vinylstatus-com-open-sans-${index === 0 ? "bold" : "extrabold"}-letter-spacing)] leading-[var(--www-vinylstatus-com-open-sans-${index === 0 ? "bold" : "extrabold"}-line-height)] whitespace-nowrap flex items-center justify-center [font-style:var(--www-vinylstatus-com-open-sans-${index === 0 ? "bold" : "extrabold"}-font-style)] font-www-vinylstatus-com-open-sans-${index === 0 ? "bold" : "extrabold"} font-[number:var(--www-vinylstatus-com-open-sans-${index === 0 ? "bold" : "extrabold"}-font-weight)] text-[#f97805] text-[length:var(--www-vinylstatus-com-open-sans-${index === 0 ? "bold" : "extrabold"}-font-size)]`}
                  >
                    {number}
                  </div>
                </div>
              </div>
            ))}

            <div className="inline-flex flex-col items-start justify-center pl-[15px] pr-0 py-0 relative self-stretch flex-[0_0_auto]">
              <div className="inline-flex flex-col h-[17.5px] items-center relative">
                <div className="inline-flex items-start relative flex-[0_0_auto]">
                  <img
                    className="relative w-[17.5px] h-[17.5px]"
                    alt="Next"
                    src="/img/component-6-58.svg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
