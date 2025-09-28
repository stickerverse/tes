import React from "react";

const testimonialData = [
  {
    id: 1,
    name: "Angela S.",
    image: "/img/angela-s-s-sticker-application-1.png",
    title: "Precision Prints, Impressive Turnaround!",
    review:
      "Vinyl Status helps me deliver top-quality products to\nmy customers. The easy-to-use platform, fast\nshipping, and reliable customer service make Vinyl\nStatus my go-to choice for vinyl stickers.",
    rating: 5,
  },
  {
    id: 2,
    name: "Jordan L.",
    image: "/img/jordan-l-s-sticker-application-1.png",
    title: "Quality and Affordability Combined!",
    review:
      "I've tried several vinyl sticker services in the past, but\nnone compare to Vinyl Status. The customization\noptions are endless, allowing me to create unique\nstickers for my personal projects.",
    rating: 5,
  },
  {
    id: 3,
    name: "Jamie M.",
    image: "/img/jamie-m-s-sticker-application-1.png",
    title: "Stunning Designs Made Easy!",
    review:
      "The quality is outstanding, and the turnaround time\nis impressive. I highly recommend Vinyl Status to\nanyone looking for top-notch vinyl stickers.",
    rating: 5,
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="inline-flex items-center relative flex-[0_0_auto]">
      {Array.from({ length: rating }, (_, index) => (
        <div
          key={index}
          className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]"
        >
          <div className="relative w-fit mt-[-1.00px] [font-family:'Hiragino_Sans-W0',Helvetica] font-normal text-[#fec600] text-lg tracking-[0] leading-7 whitespace-nowrap flex items-center justify-center">
            ★
          </div>
        </div>
      ))}
    </div>
  );
};

const TestimonialCard = ({
  testimonial,
}: { testimonial: (typeof testimonialData)[0] }) => {
  return (
    <div className="flex flex-col items-start justify-center pl-2 pr-1 py-0 relative flex-1 self-stretch grow">
      <article className="flex flex-col h-[415.74px] items-start p-6 relative self-stretch w-full bg-[#101727] rounded-[14px]">
        <header className="flex flex-col items-start pt-0 pb-4 px-0 relative self-stretch w-full flex-[0_0_auto] z-[1]">
          <div
            className="relative self-stretch w-full h-[183.74px] rounded-[10px] bg-cover bg-[50%_50%]"
            style={{ backgroundImage: `url(${testimonial.image})` }}
            role="img"
            aria-label={`${testimonial.name}'s sticker application`}
          />
        </header>

        <div className="flex flex-col items-start relative flex-1 self-stretch w-full grow mt-[-2.27e-13px] z-0">
          <div className="flex flex-col items-start pt-0 pb-3 px-0 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex items-center justify-between relative self-stretch w-full flex-[0_0_auto]">
              <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                <h3 className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-white text-lg leading-7 flex items-center justify-center tracking-[0] whitespace-nowrap">
                  {testimonial.name}
                </h3>
              </div>

              <StarRating rating={testimonial.rating} />
            </div>
          </div>

          <div className="items-start pt-0 pb-2 px-0 relative self-stretch w-full flex-[0_0_auto] flex flex-col">
            <div className="flex items-start self-stretch w-full flex-col relative flex-[0_0_auto]">
              <h4 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-white text-base tracking-[0] leading-6">
                {testimonial.title}
              </h4>
            </div>
          </div>

          <div className="flex flex-col items-start relative flex-1 self-stretch w-full grow">
            <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#d0d5db] text-sm tracking-[0] leading-6">
              {testimonial.review.split("\n").map((line, index) => (
                <React.Fragment key={index}>
                  {line}
                  {index < testimonial.review.split("\n").length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

export const GallerySection = (): JSX.Element => {
  return (
    <section className="flex-col w-full items-center gap-8 px-[70px] py-20 top-[4259px] left-0 bg-black flex absolute">
      <header className="items-center relative self-stretch flex-[0_0_auto] flex flex-col w-full">
        <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-[42px] text-center tracking-[0] leading-[50px]">
          Discover What Our Customers
          <br />
          Have to Say
        </h2>
      </header>

      <div className="relative w-[1152px] h-[423.74px] overflow-hidden">
        <div className="flex w-[calc(100%_+_8px)] items-start justify-center relative -left-2">
          {testimonialData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};
