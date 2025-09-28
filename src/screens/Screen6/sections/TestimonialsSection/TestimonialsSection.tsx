import React from "react";

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="flex flex-col max-w-screen-2xl w-[calc(100%_-_177px)] items-start gap-12 px-4 py-12 absolute top-[2703px] left-[88px]">
      <header className="flex flex-col items-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
        <div className="items-center relative self-stretch w-full flex-[0_0_auto] flex flex-col">
          <h2 className="self-stretch [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-4xl text-center tracking-[-0.90px] leading-10 relative flex items-center justify-center mt-[-1.00px]">
            Customize Your Stickers With Vinyl Status
          </h2>
        </div>

        <div className="flex flex-col max-w-screen-md w-[768px] items-center relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-base text-center tracking-[0] leading-6">
            Our vinyl products are crafted with precision and attention to
            detail, ensuring durability and vibrant colors
            <br />
            that stand the test of time.
          </p>
        </div>
      </header>

      <img
        className="relative self-stretch w-full flex-[0_0_auto] object-cover"
        alt="Group photo album showcasing various vinyl sticker designs and customization options"
        src="/img/group-photo-album.svg"
      />
    </section>
  );
};
