"use client";
import React from "react";

interface ButtonType {
  url: string;
  name: string;
  variant: "primary" | "secondary";
}

interface CardType {
  steps: string;
  title: string;
  content: string;
}

interface Blocktype {
  heading: string;
  subHeading: string;
  button: ButtonType[];
  cards: CardType[];
}

const stepColors = [
  { bg: "bg-[rgba(63,127,255,0.3)]", text: "text-[#3f7fff]" },
  { bg: "bg-[rgba(80,207,124,0.3)]", text: "text-[#50cf7c]" },
  { bg: "bg-[rgba(255,71,138,0.3)]", text: "text-[#ff478a]" },
];

const ContentCards = ({ block }: { block: Blocktype }) => {
  return (
    <section className="mb-[140px] lg:mb-0 py-10 bg-[#0a0d14] px-6 lg:px-20 xl:px-40">
      <div className="container">
        <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-[60px] relative max-w-[650px] lg:max-w-full mx-auto">
          {/* Left Side */}
          <div className="flex flex-col items-start lg:sticky top-0 lg:max-w-[43%]">
            <div className="pt-[20px] lg:pt-[200px]">
              <h2 className="text-3xl lg:text-5xl font-semibold text-neutral-200 leading-[120%]">
                {block.heading}
              </h2>
            </div>

            <div className="mt-8">
              <p className="text-base text-neutral-400 font-medium">
                {block.subHeading}
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 mt-10 w-full">
              {block.button?.map((btn, i) => (
                <a
                  key={i}
                  href={btn.url}
                  className={`py-[16px] rounded-full text-lg font-bold leading-[125%] px-[30px] xl:px-[46px] inline-flex justify-center text-center w-full transition ${
                    btn.variant === "primary"
                      ? "bg-transparent border-2 border-neutral-600 text-neutral-200 hover:bg-blue-600 hover:border-blue-600"
                      : "bg-blue-600 border-2 border-blue-600 text-neutral-200 hover:bg-[#1462ff] hover:border-[#1462ff]"
                  }`}
                >
                  {btn.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right Side (Cards) */}
          <div className="relative pt-0 lg:pt-[200px]">
            {/* Sticky decorative background */}
            <div className="absolute top-0 w-full h-full hidden lg:block">
              <div
                className="w-full h-screen top-0 sticky z-[1]"
                style={{
                  backgroundImage: `url("https://www.zert.com/images/footerBlueCircleMobile.svg")`,
                  backgroundSize: "500px 500px",
                  backgroundPosition: "-30px 100px",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-[30px] lg:gap-[100px] relative z-10">
              {block.cards?.map((card, i) => (
                <div
                  key={i}
                  className="py-7 lg:py-8 px-7 lg:px-10 lg:max-w-[490px] bg-[#1b1f27] rounded-2xl flex flex-col border border-[#94A0B8CC]"
                >
                  {/* Step */}
                  <div
                    className={`w-fit px-4 rounded-3xl flex justify-center items-center py-2 ${
                      stepColors[i % stepColors.length].bg
                    }`}
                  >
                    <p
                      className={`text-sm lg:text-lg font-medium uppercase ${
                        stepColors[i % stepColors.length].text
                      }`}
                    >
                      {card.steps}
                    </p>
                  </div>

                  {/* Title */}
                  <div className="mt-6 lg:mt-16">
                    <h3 className="text-xl lg:text-3xl font-semibold text-neutral-200 leading-[133%]">
                      {card.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="mt-6 lg:mb-6">
                    <p className="text-neutral-300 text-lg leading-[162%]">
                      {card.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentCards;
