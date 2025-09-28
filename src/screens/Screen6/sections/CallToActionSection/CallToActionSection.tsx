import React, { useState } from "react";

interface FAQItem {
  id: number;
  question: string;
  answer?: string;
  isExpanded: boolean;
}

export const CallToActionSection = (): JSX.Element => {
  const [faqItems, setFaqItems] = useState<FAQItem[]>([
    {
      id: 1,
      question: "What are vinyl stickers made of?",
      answer:
        "Our vinyl stickers are made from high-quality, durable vinyl that is both waterproof and UV-resistant. This makes them ideal for both indoor and outdoor use.",
      isExpanded: true,
    },
    {
      id: 2,
      question: "Can these vinyl stickers be used outdoors?",
      isExpanded: false,
    },
    {
      id: 3,
      question: "How long do vinyl stickers last?",
      isExpanded: false,
    },
    {
      id: 4,
      question: "Are vinyl stickers easy to apply?",
      isExpanded: false,
    },
    {
      id: 5,
      question: "Can I customize the size of my vinyl stickers?",
      isExpanded: false,
    },
    {
      id: 6,
      question: "Will the stickers leave residue when removed?",
      isExpanded: false,
    },
    {
      id: 7,
      question: "What surfaces do vinyl stickers stick to?",
      isExpanded: false,
    },
    {
      id: 8,
      question: "Can I get custom designs printed on vinyl stickers?",
      isExpanded: false,
    },
    {
      id: 9,
      question: "How long does it take to receive my vinyl stickers?",
      isExpanded: false,
    },
  ]);

  const toggleFAQ = (id: number) => {
    setFaqItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, isExpanded: !item.isExpanded } : item,
      ),
    );
  };

  return (
    <section className="flex flex-col max-w-screen-xl w-[calc(100%_-_433px)] items-start gap-12 px-10 py-12 absolute top-[7683px] left-[216px]">
      <header className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <div className="items-center relative self-stretch w-full flex-[0_0_auto] flex flex-col">
          <h1 className="self-stretch [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-4xl text-center tracking-[-0.90px] leading-10 relative flex items-center justify-center mt-[-1.00px]">
            Answers to Your Questions
          </h1>
        </div>

        <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
          <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-500 text-base text-center tracking-[0] leading-6">
            Get Clarity on Your Printing Process
          </p>
        </div>
      </header>

      <div
        className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]"
        role="list"
      >
        {faqItems.map((item) => (
          <article
            key={item.id}
            className={`flex flex-col items-start px-0 py-5 relative self-stretch w-full flex-[0_0_auto] rounded-[14px] overflow-hidden ${
              item.isExpanded ? "bg-[#4f39f6]" : "bg-black"
            }`}
            role="listitem"
          >
            <button
              className="relative self-stretch w-full h-[60px] rounded-lg cursor-pointer"
              onClick={() => toggleFAQ(item.id)}
              aria-expanded={item.isExpanded}
              aria-controls={`faq-answer-${item.id}`}
            >
              <span className="absolute top-4 left-6 h-7 flex items-center justify-center font-www-vinylstatus-com-semantic-button font-[number:var(--www-vinylstatus-com-semantic-button-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-button-font-size)] tracking-[var(--www-vinylstatus-com-semantic-button-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-button-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-button-font-style)]">
                {item.question}
              </span>

              <div className="flex flex-col items-end absolute top-4 right-14">
                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <img
                    className="relative w-5 h-5"
                    alt={item.isExpanded ? "Collapse" : "Expand"}
                    src={
                      item.isExpanded
                        ? "/img/component-1-151.svg"
                        : "/img/component-1-166.svg"
                    }
                  />
                </div>
              </div>

              <img
                className="absolute top-[18px] left-[1160px] w-4 h-4"
                alt=""
                src={
                  item.isExpanded
                    ? "/img/component-13.svg"
                    : "/img/component-1-167.svg"
                }
              />
            </button>

            {item.isExpanded && item.answer && (
              <div
                id={`faq-answer-${item.id}`}
                className="flex flex-col items-start pt-2 pb-6 px-6 relative self-stretch w-full flex-[0_0_auto]"
              >
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#fffefee6] text-base tracking-[0] leading-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
