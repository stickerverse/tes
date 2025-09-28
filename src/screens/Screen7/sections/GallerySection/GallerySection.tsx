import React from "react";

export const GallerySection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-[1536px] items-start gap-12 px-4 py-12 relative flex-[0_0_auto]">
      <header className="flex flex-col items-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
          <h1 className="font-bold text-neutral-950 text-4xl tracking-[-0.90px] leading-10 relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] text-center">
            Customize Your Stickers With Vinyl Status
          </h1>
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
        src="/img/group-photo-album-1.svg"
      />
    </section>
  );
};
