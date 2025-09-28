import React from "react";

export const TestimonialsSection = (): JSX.Element => {
  const features = [
    {
      id: 1,
      image: "/img/made-in-the-usa-1.png",
      title: "Made In The USA",
      maxWidth: "254px",
      width: "254px",
    },
    {
      id: 2,
      image: "/img/worldwide-shipping-4.png",
      title: "Worldwide Shipping",
      maxWidth: "304px",
      width: "304px",
    },
    {
      id: 3,
      image: "/img/fast-shipping-1.png",
      title: "Fast Shipping",
      maxWidth: "326px",
      width: "326px",
    },
  ];

  return (
    <section className="flex flex-col w-[1200px] items-start gap-12 px-6 py-12 relative flex-[0_0_auto] rounded-2xl bg-[url(/img/background-1.png)] bg-cover bg-[50%_50%]">
      <header className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
        <h2 className="relative flex items-center justify-center self-stretch mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-3 font-[number:var(--www-vinylstatus-com-semantic-heading-3-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-heading-3-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-3-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-3-line-height)] [font-style:var(--www-vinylstatus-com-semantic-heading-3-font-style)]">
          Try It, Risk Free
        </h2>
      </header>

      <div className="flex items-start justify-center gap-12 relative self-stretch w-full flex-[0_0_auto]">
        {features.map((feature) => (
          <article
            key={feature.id}
            className="flex flex-col w-[352px] items-center relative self-stretch"
          >
            <div className="inline-flex flex-col items-start pt-0 pb-6 px-0 relative flex-[0_0_auto]">
              <div className="inline-flex items-center justify-center relative flex-[0_0_auto]">
                <div
                  className={`relative max-w-[${feature.maxWidth}] w-[${feature.width}] self-stretch bg-[url(${feature.image})] bg-cover bg-[50%_50%]`}
                  role="img"
                  aria-label={feature.title}
                />
              </div>
            </div>

            <div className="inline-flex flex-col items-start pt-0 pb-2 px-0 relative flex-[0_0_auto]">
              <div className="inline-flex items-center flex-col relative flex-[0_0_auto]">
                <h3 className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-4 font-[number:var(--www-vinylstatus-com-semantic-heading-4-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-heading-4-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-4-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-4-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-heading-4-font-style)]">
                  {feature.title}
                </h3>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
