import React, { useState } from "react";

export const FrameWrapperSection = (): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  const designOptions = [
    {
      id: "upload",
      title: "Upload your design",
      description: "Drag & drop your file or Browse.",
    },
    {
      id: "build",
      title: "Build a new design",
      description: "Use our online editor to build from scratch.",
    },
    {
      id: "later",
      title: "Add your design later",
      description: "No rush! You can email us your design later.",
    },
  ];

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleContinue = () => {
    if (selectedOption) {
      console.log(`Selected option: ${selectedOption}`);
    }
  };

  return (
    <section className="flex flex-col w-full h-full items-start pt-4 pb-[207px] px-[472.5px] absolute top-[195px] left-0 bg-white">
      <div className="flex flex-col items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
        <div className="relative max-w-screen-md w-[768px] h-[592px]">
          <header className="items-center absolute top-0 left-0 flex flex-col w-full">
            <h1 className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#1d2838] text-3xl text-center tracking-[0] leading-9 whitespace-nowrap">
              Upload or Create your Design
            </h1>
          </header>

          <div className="flex flex-col w-full items-center absolute top-[52px] left-0">
            <p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#495565] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
              Free setup included. Review your proof online.
            </p>
          </div>

          <div className="flex w-full items-start justify-center absolute top-[520px] left-0">
            <button
              className="all-[unset] box-border flex w-[450px] px-8 py-5 relative bg-[#f97805] rounded-[100px] shadow-[0px_1px_2px_#0000000d] items-center justify-center cursor-pointer hover:bg-[#e66d04] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleContinue}
              disabled={!selectedOption}
              aria-label="Continue with selected design option"
            >
              <span className="text-2xl text-center leading-8 whitespace-nowrap relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-white tracking-[0]">
                CONTINUE
              </span>
            </button>
          </div>

          <fieldset className="flex flex-col w-full items-center gap-2.5 absolute top-28 left-0">
            <legend className="sr-only">Choose your design option</legend>
            {designOptions.map((option) => (
              <label
                key={option.id}
                className="flex flex-col max-w-md w-[448px] items-start p-1 relative flex-[0_0_auto] bg-black rounded-2xl cursor-pointer hover:bg-gray-800 transition-colors duration-200"
                htmlFor={option.id}
              >
                <div className="flex items-center p-6 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-2xl">
                  <div className="flex flex-col w-8 h-5 items-start pl-0 pr-3 py-0 relative">
                    <input
                      type="radio"
                      id={option.id}
                      name="designOption"
                      value={option.id}
                      checked={selectedOption === option.id}
                      onChange={() => handleOptionSelect(option.id)}
                      className="relative w-5 h-5 bg-white rounded-[50px] border border-solid border-[#6f6f7b] appearance-none checked:bg-[#f97805] checked:border-[#f97805] focus:outline-none focus:ring-2 focus:ring-[#f97805] focus:ring-offset-2"
                      aria-describedby={`${option.id}-description`}
                    />
                  </div>

                  <div className="inline-flex flex-col items-start gap-1 relative flex-[0_0_auto]">
                    <div className="items-start relative self-stretch flex-[0_0_auto] flex flex-col w-full">
                      <h3 className="w-fit font-semibold text-[#1d2838] text-lg leading-7 whitespace-nowrap relative flex items-center justify-center mt-[-1.00px] [font-family:'Inter',Helvetica] tracking-[0]">
                        {option.title}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                      <p
                        id={`${option.id}-description`}
                        className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#495565] text-[16.6px] tracking-[0] leading-7 whitespace-nowrap"
                      >
                        {option.id === "upload" ? (
                          <>
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#495565] text-[16.6px] tracking-[0] leading-7">
                              Drag &amp; drop your file or{" "}
                            </span>
                            <span className="underline">Browse.</span>
                          </>
                        ) : (
                          option.description
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </section>
  );
};
