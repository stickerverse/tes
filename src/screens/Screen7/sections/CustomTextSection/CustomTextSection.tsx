import React, { useState } from "react";

interface FAQItem {
  id: number;
  question: string;
  answer?: string;
  isExpanded: boolean;
}

export const CustomTextSection = (): JSX.Element => {
  const [faqItems, setFaqItems] = useState<FAQItem[]>([
    {
      id: 1,
      question: "How do I request custom vinyl stickers from Vinyl Status?",
      answer:
        "To request custom vinyl stickers from Vinyl Status, simply reach out to us with your design ideas, preferred size, quantity, and any other specifications you have in mind.",
      isExpanded: true,
    },
    {
      id: 2,
      question:
        "Are there any limitations to the colors I can use for custom vinyl stickers?",
      isExpanded: false,
    },
    {
      id: 3,
      question: "What sizes are available for custom vinyl stickers?",
      isExpanded: false,
    },
    {
      id: 4,
      question: "How long do Vinyl Status stickers last?",
      isExpanded: false,
    },
    {
      id: 5,
      question:
        "Do you offer discounts for large or repeat custom vinyl sticker orders?",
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
    <section className="flex flex-col w-[1280px] items-start gap-12 px-10 py-12 relative flex-[0_0_auto]">
      <header className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
          <h1 className="font-bold text-neutral-950 text-4xl tracking-[-0.90px] leading-10 relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] text-center">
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
              className="relative self-stretch w-full h-[60px] rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              onClick={() => toggleFAQ(item.id)}
              aria-expanded={item.isExpanded}
              aria-controls={`faq-answer-${item.id}`}
            >
              <h2 className="absolute top-4 left-6 flex items-center justify-start font-www-vinylstatus-com-semantic-button font-[number:var(--www-vinylstatus-com-semantic-button-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-button-font-size)] tracking-[var(--www-vinylstatus-com-semantic-button-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-button-line-height)] [font-style:var(--www-vinylstatus-com-semantic-button-font-style)] max-w-[1100px] text-left">
                {item.question}
              </h2>

              <div className="absolute top-4 right-14">
                <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                  <img
                    className="relative w-5 h-5"
                    alt={item.isExpanded ? "Collapse" : "Expand"}
                    src={
                      item.isExpanded
                        ? "/img/component-1-199.svg"
                        : "/img/component-1-206.svg"
                    }
                  />
                </div>
              </div>

              <img
                className="absolute top-[18px] left-[1160px] w-4 h-4"
                alt=""
                src={
                  item.isExpanded
                    ? "/img/component-14.svg"
                    : "/img/component-1-207.svg"
                }
              />
            </button>

            {item.isExpanded && item.answer && (
              <div
                id={`faq-answer-${item.id}`}
                className="flex flex-col items-start pt-2 pb-9 px-6 relative self-stretch w-full flex-[0_0_auto]"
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
