import React from "react";

const reviewsData = [
  {
    id: 1,
    title: "Insta sticker",
    content: "Was exactly as described. Works for what we needed it for.",
    author: "Reannen A.",
    date: "09/26/25",
    rating: 5,
    initial: "R",
    helpfulYes: 0,
    helpfulNo: 0,
    verified: true,
  },
  {
    id: 2,
    title: "Decals",
    content: "Great business. Quick shipping. Super product.",
    author: "Kurt S.",
    date: "09/22/25",
    rating: 5,
    initial: "K",
    helpfulYes: 0,
    helpfulNo: 0,
    verified: true,
    reviewedProduct: "Custom Text Vinyl Lettering Stickers / Decals",
  },
  {
    id: 3,
    title: "Top quality product",
    content: "Top quality product",
    author: "Steve C.",
    date: "09/22/25",
    rating: 5,
    initial: "S",
    helpfulYes: 0,
    helpfulNo: 0,
    verified: true,
  },
  {
    id: 4,
    title: "Nice sticker!",
    content: "Great!!",
    author: "Teanna M.",
    date: "09/22/25",
    rating: 5,
    initial: "T",
    helpfulYes: 0,
    helpfulNo: 0,
    verified: true,
  },
  {
    id: 5,
    title: "HaloCybertruck benefits from VinylStatus!",
    content:
      "The decal came out very nicely. It was easy to install and since applying it to the HaloCybertruck I've had more people connecting with us on Instagram.\nThank you for helping to make that happen!",
    author: "Ken S.",
    date: "09/20/25",
    rating: 5,
    initial: "K",
    helpfulYes: 0,
    helpfulNo: 0,
    verified: true,
  },
];

const paginationNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const CustomerReviewsSection = (): JSX.Element => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <div
        key={index}
        className="inline-flex flex-col items-start relative flex-[0_0_auto]"
      >
        <img
          className="relative w-[17.5px] h-[17.5px]"
          alt="Star"
          src={
            index < rating
              ? "/img/component-7-51.svg"
              : "/img/component-7-50.svg"
          }
        />
      </div>
    ));
  };

  const renderOverallStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <div
        key={index}
        className="inline-flex items-start relative flex-[0_0_auto]"
      >
        <img
          className="relative w-5 h-5"
          alt="Star"
          src="/img/component-7-4.svg"
        />
      </div>
    ));
  };

  return (
    <div className="relative w-[1200px] h-[1315px]">
      <div className="flex flex-col w-full items-center absolute top-0 left-0">
        <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-5-title font-[number:var(--www-vinylstatus-com-semantic-heading-5-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-semantic-heading-5-title-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-5-title-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-5-title-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-heading-5-title-font-style)]">
          Reviews For Custom Instagram Username Stickers / Decals
        </h1>
      </div>

      <div className="flex w-full items-start justify-center absolute top-[83px] left-0">
        <div className="inline-flex flex-col items-start px-9 py-0 relative self-stretch flex-[0_0_auto]">
          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-black text-[#212121] text-3xl text-center leading-[45px] whitespace-nowrap flex items-center justify-center tracking-[0]">
              4.9 / 5
            </div>
          </div>

          <div className="flex items-start justify-center pt-[6.5px] pb-[5px] px-0 relative self-stretch w-full flex-[0_0_auto]">
            {renderOverallStars()}
          </div>
        </div>

        <div className="inline-flex flex-col items-start px-9 py-0 relative self-stretch flex-[0_0_auto]">
          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-black text-[#212121] text-3xl text-center leading-[45px] whitespace-nowrap flex items-center justify-center tracking-[0]">
              1983
            </div>
          </div>

          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-black text-[#212121] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
              Total Reviews
            </div>
          </div>
        </div>

        <div className="inline-flex flex-col items-start px-9 py-0 relative self-stretch flex-[0_0_auto]">
          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Lato',Helvetica] font-black text-[#212121] text-3xl text-center leading-[45px] whitespace-nowrap flex items-center justify-center tracking-[0]">
              5
            </div>
          </div>

          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="font-www-vinylstatus-com-lato-black font-[number:var(--www-vinylstatus-com-lato-black-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-lato-black-font-size)] text-center leading-[var(--www-vinylstatus-com-lato-black-line-height)] relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[var(--www-vinylstatus-com-lato-black-letter-spacing)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-lato-black-font-style)]">
              Questions Asked
            </div>
          </div>
        </div>
      </div>

      <div className="absolute w-full top-40 left-0 h-[1156px] flex flex-col">
        <div className="ml-[137.9px] mr-[1062.1px] flex-1 max-h-px relative">
          <div className="flex flex-col w-[calc(100%_+_88px)] items-start absolute top-[15px] -left-32">
            <div className="relative w-fit mt-[-1.00px] mr-[-0.09px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#f97805] text-[14.5px] leading-[17px] whitespace-nowrap flex items-center justify-center tracking-[0]">
              Powered by
            </div>
          </div>

          <div className="flex flex-col w-[calc(100%_+_40px)] items-start px-[5px] py-2.5 absolute top-0 -left-10">
            <div className="inline-flex items-start relative flex-[0_0_auto]">
              <img
                className="relative w-[30px] h-[30px]"
                alt="Logo"
                src="/img/component-7-5.svg"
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
                src="/img/component-7-6.svg"
              />
            </div>

            <div className="relative flex items-center justify-center w-fit [font-family:'Open_Sans',Helvetica] font-extrabold text-white text-[14.9px] text-center tracking-[0] leading-[17px] whitespace-nowrap">
              ASK A QUESTION
            </div>
          </button>
        </div>

        <nav className="flex ml-2.5 mr-[945.5px] flex-1 max-h-[30px] relative mt-[35px] w-[244.5px] items-start justify-center gap-[18px] pl-0 pr-[18px] pt-0 pb-1">
          <div className="flex flex-col w-[110.09px] items-start relative">
            <div className="flex min-w-5 items-start gap-[4.15px] pt-[0.25px] pb-[9.75px] px-0 relative self-stretch w-full flex-[0_0_auto] border-b-[3px] [border-bottom-style:solid] border-[#f97805]">
              <div className="relative flex items-center justify-center w-fit mt-[-3.00px] [font-family:'Open_Sans',Helvetica] font-bold text-[#f97805] text-base tracking-[0] leading-4 whitespace-nowrap">
                Reviews
              </div>

              <div className="relative w-fit mt-[-3.00px] mr-[-8.06px] [font-family:'Open_Sans',Helvetica] font-bold text-[#f97805] text-base leading-4 whitespace-nowrap flex items-center justify-center tracking-[0]">
                (1983)
              </div>
            </div>
          </div>

          <div className="flex flex-col w-[98.41px] items-start relative">
            <div className="flex min-w-5 max-w-[250px] items-start gap-[4.15px] pt-[0.25px] pb-[6.75px] px-0 relative w-full flex-[0_0_auto] overflow-hidden">
              <div className="[font-family:'Open_Sans',Helvetica] font-extrabold text-[#6b6d76] text-[14.5px] leading-4 relative flex items-center justify-center w-fit mt-[-1.00px] tracking-[0] whitespace-nowrap">
                Questions
              </div>

              <div className="relative w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#6b6d76] text-[14.4px] leading-4 whitespace-nowrap flex items-center justify-center tracking-[0]">
                (5)
              </div>
            </div>
          </div>
        </nav>

        <div className="flex flex-1 max-h-[989.5px] relative flex-col w-[1200px] items-center">
          {reviewsData.map((review) => (
            <article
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
                    {review.content.split("\n").map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        {index < review.content.split("\n").length - 1 && (
                          <br />
                        )}
                      </React.Fragment>
                    ))}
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
                      {review.author}
                    </div>
                  </div>

                  <div
                    className="inline-flex flex-col items-start absolute bottom-0"
                    style={{ left: `${review.author.length * 8 + 10}px` }}
                  >
                    <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-normal text-[#212121] text-base tracking-[0] leading-[17px] whitespace-nowrap">
                      Verified Buyer
                    </div>
                  </div>
                </div>

                <div className="flex flex-col w-[calc(100%_-_1130px)] items-start absolute top-14 left-[1130px]">
                  <time className="relative flex items-center justify-center w-fit mt-[-1.00px] mr-[-1.03px] [font-family:'Open_Sans',Helvetica] font-normal text-[#212121] text-xs tracking-[0] leading-[17px] whitespace-nowrap">
                    {review.date}
                  </time>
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
                        alt="Verified badge"
                        src="/img/component-7-42.svg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute w-[calc(100%_-_59px)] left-[59px] h-[18px]"
                style={{ top: review.reviewedProduct ? "160px" : "144px" }}
              >
                <div className="flex flex-col w-[calc(100%_-_1044px)] items-start absolute -top-0.5 left-0">
                  <div className="relative w-[76.91px] h-[21.5px]">
                    <div className="inline-flex items-start absolute top-[3px] left-0">
                      <img
                        className="relative w-[17.5px] h-[17.5px]"
                        alt="Share icon"
                        src="/img/component-7-43.svg"
                      />
                    </div>

                    <div className="absolute top-1 left-[22px] w-[35px] h-[17px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
                      Share
                    </div>

                    <div className="inline-flex items-start absolute top-2 left-[61px]">
                      <img
                        className="relative w-3 h-3"
                        alt="Share arrow"
                        src="/img/component-7-44.svg"
                      />
                    </div>
                  </div>
                </div>

                {review.reviewedProduct && (
                  <div className="flex w-full items-start gap-2.5 pl-[76.91px] pr-[647.26px] py-0 absolute -top-[18px] left-0">
                    <div className="flex flex-col w-[98.84px] items-start relative">
                      <div className="relative flex items-center justify-center w-fit mt-[-1.00px] mr-[-0.16px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#212121] text-[14.4px] tracking-[0] leading-[17px] whitespace-nowrap">
                        Reviewed on:
                      </div>
                    </div>

                    <div className="inline-flex items-start px-0 py-px relative flex-[0_0_auto]">
                      <p className="relative w-fit mt-[-1.00px] [font-family:'Open_Sans',Helvetica] font-extrabold text-[#f97805] text-[12.4px] leading-[17px] whitespace-nowrap flex items-center justify-center tracking-[0]">
                        {review.reviewedProduct}
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute w-[calc(100%_-_882px)] top-0 left-[882px] h-[18px] flex">
                  <div className="flex items-center justify-center mt-px w-[152.32px] h-[17px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
                    Was This Review Helpful?
                  </div>

                  <button className="inline-flex w-[17.5px] h-[17.5px] relative ml-[13.8px] items-start">
                    <div className="inline-flex items-start relative flex-[0_0_auto]">
                      <img
                        className="relative w-[17.5px] h-[17.5px]"
                        alt="Thumbs up"
                        src="/img/component-7-45.svg"
                      />
                    </div>
                  </button>

                  <div className="mt-px w-[7.8px] h-[17px] ml-[4.1px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
                    {review.helpfulYes}
                  </div>

                  <button className="inline-flex w-[17.5px] h-[17.5px] relative ml-[13.8px] items-start">
                    <div className="inline-flex items-start relative flex-[0_0_auto]">
                      <img
                        className="relative w-[17.5px] h-[17.5px]"
                        alt="Thumbs down"
                        src="/img/component-7-46.svg"
                      />
                    </div>
                  </button>

                  <div className="mt-px w-[7.8px] h-[17px] ml-[4.1px] font-www-vinylstatus-com-open-sans-regular-title font-[number:var(--www-vinylstatus-com-open-sans-regular-title-font-weight)] text-[#212121] text-[length:var(--www-vinylstatus-com-open-sans-regular-title-font-size)] leading-[var(--www-vinylstatus-com-open-sans-regular-title-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-open-sans-regular-title-letter-spacing)] [font-style:var(--www-vinylstatus-com-open-sans-regular-title-font-style)]">
                    {review.helpfulNo}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <nav
            className="flex items-start justify-center pt-5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]"
            aria-label="Pagination"
          >
            <div className="inline-flex flex-col items-start justify-center pl-0 pr-[30px] py-0 relative self-stretch flex-[0_0_auto]">
              <div className="inline-flex flex-col h-[17.5px] items-center relative">
                <div className="inline-flex items-start relative flex-[0_0_auto]">
                  <img
                    className="relative w-[17.5px] h-[17.5px]"
                    alt="Previous page"
                    src="/img/component-7-57.svg"
                  />
                </div>
              </div>
            </div>

            {paginationNumbers.map((number) => (
              <div
                key={number}
                className="inline-flex flex-col items-start justify-center pl-0 pr-[15px] py-0 relative self-stretch flex-[0_0_auto]"
              >
                <div className="inline-flex flex-col h-[17.5px] items-center relative">
                  <div
                    className={`relative w-fit mt-[-1.00px] text-[#f97805] text-center leading-[var(--www-vinylstatus-com-open-sans-${number === 1 ? "bold" : "extrabold"}-line-height)] whitespace-nowrap flex items-center justify-center tracking-[var(--www-vinylstatus-com-open-sans-${number === 1 ? "bold" : "extrabold"}-letter-spacing)] font-www-vinylstatus-com-open-sans-${number === 1 ? "bold" : "extrabold"} font-[number:var(--www-vinylstatus-com-open-sans-${number === 1 ? "bold" : "extrabold"}-font-weight)] text-[length:var(--www-vinylstatus-com-open-sans-${number === 1 ? "bold" : "extrabold"}-font-size)] [font-style:var(--www-vinylstatus-com-open-sans-${number === 1 ? "bold" : "extrabold"}-font-style)]`}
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
                    alt="Next page"
                    src="/img/component-7-58.svg"
                  />
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};
