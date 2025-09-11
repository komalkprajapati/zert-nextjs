"use client"

import React from "react";
import { motion } from "framer-motion";
import FeaturesSection from "@/components/FeaturesSection";
import ContentCards from "@/components/ContentCard";
import Image from "next/image";
const RenderBlock = ({ layout }: { layout: any[] }) => {
  return (
    <div>
      {layout.map((block: any, i: number) => {
        switch (block.blockType) {
          case "hero":
            return (
              <section key={i}
                className="relative -z-10 overflow-hidden px-4 sm:px-5 pt-[190px] md:pt-[200px] lg:pt-[60px] pb-[50px] md:pb-[200px] lg:pb-[250px] min-h-[1242px]"
              >
                {/* Left blur circle */}
                <div className="absolute -left-[50%] sm:left-[25%] top-[15%] sm:top-[15%] -z-10 w-full max-w-[323px] lg:max-w-[500] h-[323px] lg:h-[500] rounded-full blur-[100px] bg-blue-500 opacity-40"></div>

                {/* Right blur circle */}
                <div className="absolute -right-[50%] sm:right-[30%] top-[40%] sm:-top-[5%] -z-10 w-full max-w-[323px] lg:max-w-[500px] h-[323px] lg:h-[500px] rounded-full blur-[100px] bg-purple-500 opacity-40"></div>

                {/* Content */}
                <div className="w-full max-w-[620px] mx-auto flex flex-col items-center gap-9">
                  {/* Heading */}
                  <div className="text-center text-gray-200 tracking-tight">
                    <h1 className="text-4xl md:text-5xl lg:text-[83px] font-bold leading-25">
                      {block.heading}
                    </h1>
                  </div>

                  {/* Subtext */}
                  <div className="text-center text-gray-300  text-xl">
                    <p>
                      {block.content}
                    </p>
                  </div>

                  {/* Buttons */}
                  <div className="flex lg:flex-row flex-col w-full justify-center gap-6">
                    {block.button?.map((item: any, j: number) => (
                      <a
                        href={item.url}
                        key={j}
                        className={`py-4 px-10 rounded-[36px] text-lg font-bold leading-[125%] w-full lg:w-[240px] inline-flex justify-center text-center transition-all duration-300
                       ${item.variant === "secondary"
                            ? "bg-blue-500 text-white border-2 border-blue-500 hover:bg-blue-600 hover:border-blue-600"
                            : "bg-transparent text-gray-200 border-2 border-gray-600 hover:bg-blue-500 hover:border-blue-500 hover:text-white"
                          }
        `}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            );

          case "contentImage":
            return (
              <section key={i} className="pt-16 sm:pt-20 pb-24 sm:pb-44 overflow-hidden relative">
                {/* Background Circles */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute top-0 left-0 w-screen h-full bg-no-repeat hidden lg:block digitalBgPosition"
                  style={{
                    backgroundImage:
                      "url('https://www.zert.com/images/footerBlueCircleMobile.svg'), url('https://www.zert.com/images/footerPurpleCircleMobile.svg')",
                  }}
                />

                <div className="px-4 sm:px-6 lg:px-8 w-full max-w-[1200px] mx-auto flex flex-col items-center">
                  {/* Heading */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full max-w-[643px] mb-6 sm:mb-10 text-neutral-200 tracking-[-0.48px] text-left sm:text-center"
                  >
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-snug sm:leading-tight">
                      {block.heading}
                    </h3>
                  </motion.div>

                  {/* Paragraph */}
                  <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="w-full max-w-full sm:max-w-[85%] lg:max-w-[65%] text-neutral-400 tracking-[-0.1px] text-left sm:text-center"
                  >
                    <p className="text-base sm:text-lg lg:text-xl leading-relaxed font-medium sm:font-semibold">
                      {block.content}
                    </p>
                  </motion.div>

                  {/* Images */}
                  <div className="relative w-full flex justify-center">
                    {/* Main Image */}
                    <motion.div
                      initial={{ opacity: 0, y: 200 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ amount: 0.3 }}
                      transition={{ duration: 0.9, delay: 0.1 }}
                      className="mt-12 sm:mt-20 w-full flex justify-center"
                    >
                      {block.imageDashboard && (
                        <Image
                          src={block.imageDashboard.cloudinaryUrl || block.imageDashboard.url}
                          alt="Digital wallet preview"
                          className="w-full max-w-full sm:max-w-[700px] lg:max-w-[972px] aspect-[16/10] sm:aspect-[862/614] object-cover"
                          height={900}
                          width={900}
                        />
                      )}
                    </motion.div>

                    {/* Side Floating Image */}
                    <motion.div
                      initial={{ opacity: 0, y: 200 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ amount: 0.3 }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="absolute right-2 xs:right-4 sm:-right-6 md:-right-10 bottom-[-60px] sm:-bottom-[80px] md:-bottom-[100px] w-[150px] xs:w-[200px] sm:w-[260px] md:w-[300px] lg:max-w-[348px] h-auto rotate-y-180"
                    >
                      <Image
                        src={block.imagePhone.cloudinaryUrl || block.imagePhone.url}
                        alt="Mobile wallet preview"
                        className="aspect-[3/4] sm:aspect-[250/200] md:aspect-[350/548] object-contain"
                        height={500}
                        width={500}
                      />
                    </motion.div>
                  </div>
                </div>
              </section>
            );


          case "features":
            return (
              <FeaturesSection block={block} key={i} />
            )

          case "cards":
            return (
              <section className="py-10 mx-auto px-5 sm:px-10 lg:px-30 bg-[#0a0d14]" key={i}>
                <div className="container">
                  {/* Heading */}
                  <div className="py-[60px] sm:py-[90px] max-w-[650px] lg:max-w-[90%] mx-auto">
                    <div className="max-w-[670px] w-full">
                      <div className="[&>*]:text-2xl sm:[&>*]:text-30 lg:[&>*]:text-[50px] [&>*]:font-medium  [&>*]:text-neutral-100 [&>*]:tracking-[-0.48px] [&>*]:leading-[120%]">
                        <h3>{block.heading}</h3>
                      </div>
                    </div>

                    {/* Cards grid */}
                    <div className="mt-[40px] sm:mt-[60px]">
                      <div className="flex flex-wrap gap-6 sm:gap-8 justify-center">
                        {block.cards?.map((card: any, i: number) => (
                          <div
                            key={i}
                            className="p-[20px] sm:p-[27px] flex-1 bg-[#1b1f27] basis-full sm:basis-[48%] lg:basis-[31%] max-w-full sm:max-w-[650px] rounded-2xl border border-[#94a0b8cc]"
                            style={{
                              backgroundImage: card.bgImg
                                ? `url(${card.bgImg.cloudinaryUrl || card.bgImg.url})`
                                : "none",
                              backgroundSize: "300px 300px",
                              backgroundRepeat: "no-repeat",
                              backgroundPosition: card.bgPosition,
                            }}
                          >
                            {/* Icon */}
                            {card.icon && (
                              <div className="w-11 h-11 rounded-full">
                                <Image
                                  src={card.icon.cloudinaryUrl || card.icon.url}
                                  alt={card.title}
                                  width={45}
                                  height={45}
                                  className="object-contain"
                                />
                              </div>
                            )}

                            {/* Title */}
                            <div className="[&>*]:text-xl sm:[&>*]:text-2xl [&>*]:font-semibold [&>*]:text-neutral-200 [&>*]:leading-[150%] [&>*]:mt-6">
                              <h5>{card.title}</h5>
                            </div>

                            {/* Content */}
                            <div className="[&>*]:mt-[14px] sm:[&>*]:mt-[18px] [&>*]:text-neutral-400 [&>*]:text-base sm:[&>*]:text-lg [&>*]:font-medium [&>*]:leading-[165%]">
                              <p>{card.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom text + buttons */}
                  <div className="mt-10 sm:mt-14">
                    <div className="[&>*]:text-left lg:[&>*]:text-center [&>*]:text-xl sm:[&>*]:text-3xl lg:[&>*]:text-30 [&>*]:text-neutral-200 [&>*]:font-semibold [&>*]:leading-[133%] lg:max-w-[565px] w-full lg:mx-auto">
                      <h4>{block.text}</h4>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row justify-center gap-4 sm:gap-6">
                      {block.button?.map((btn: any, i: number) => (
                        <a
                          key={i}
                          href={btn.url}
                          className={`py-[14px] sm:py-[16px] px-[30px] sm:px-[46px] rounded-[36px] text-sm sm:text-lg font-bold leading-[125%] inline-flex justify-center text-center transition w-full sm:w-[220px] lg:w-[240px] ${btn.variant === "primary"
                            ? "bg-transparent text-neutral-200 border-2 border-neutral-600 hover:bg-blue-500 hover:text-neutral-200 hover:border-blue-500"
                            : "bg-blue-500 text-neutral-200 border-2 border-blue-500 hover:bg-[#1462ff] hover:text-white hover:border-[#1462ff]"
                            }`}
                        >
                          {btn.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );


          case "contentCards":
            return (
              <ContentCards block={block} key={i} />
            )

          case "banner":
            return (
              <section className="bg-[#0a0d14]" key={i}>
                <div className="container relative overflow-hidden bg-[#0a0d14] mx-auto py-12 sm:py-20 lg:py-30 px-4 sm:px-6 lg:px-30">
                  <div className="bg-[#23272f] rounded-3xl border border-neutral-700 relative w-full mx-auto">
                    {/* Inner wrapper */}
                    <div className="py-12 sm:py-20 lg:py-[100px] px-4 sm:px-7 flex justify-center relative z-10 overflow-hidden rounded-3xl">
                      {/* Content */}
                      <div className="flex flex-col items-center justify-center max-w-[650px] lg:max-w-[670px] w-full mx-auto text-center">
                        <h3 className="text-2xl sm:text-3xl lg:text-[55px] font-medium text-neutral-200 leading-[120%] tracking-[-0.48px] px-2 sm:px-2.5">
                          {block.heading}
                        </h3>
                        <p className="text-base sm:text-lg tracking-[-0.48px] text-neutral-300 font-medium mt-6 sm:mt-8 mb-6 sm:mb-10">
                          {block.subHeading}
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 justify-center w-full">
                          {block.button?.map((btn: any, i: number) => (
                            <a
                              key={i}
                              href={btn.url}
                              className={`py-[14px] sm:py-[18px] lg:py-[20px] px-6 sm:px-8 lg:px-10 rounded-full text-sm sm:text-base lg:text-lg font-bold leading-[125%] text-nowrap inline-flex justify-center text-center w-full lg:w-auto transition ${btn.variant === "primary"
                                  ? "bg-transparent border-2 border-neutral-600 text-neutral-200 hover:bg-blue-600 hover:border-blue-600"
                                  : "bg-blue-600 border-2 border-blue-600 text-neutral-200 hover:bg-[#1462ff] hover:border-[#1462ff]"
                                }`}
                            >
                              {btn.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );


        case "article":
  return (
    <section
      className="px-4 sm:px-6 lg:px-50 py-12 sm:py-20 lg:py-40 lg:pb-50 bg-[#0a0d14]"
      key={i}
    >
      <div className="container mx-auto">
        {/* Heading + Button */}
        <div className="flex flex-col items-center flex-1 basis-0 max-w-[650px] lg:max-w-full w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:justify-between w-full gap-6 sm:gap-0">
            {/* Heading */}
            <div className="[&>*]:text-2xl sm:[&>*]:text-[30px] lg:[&>*]:text-[48px] [&>*]:font-semibold [&>*]:text-neutral-200 [&>*]:tracking-[-0.48px] [&>*]:leading-[120%]">
              <h3>{block.heading}</h3>
            </div>

            {/* Desktop button */}
            <div className="hidden lg:block">
              <a
                href="/"
                className="py-[14px] sm:py-[16px] px-6 sm:px-[36px] lg:px-[46px] bg-transparent rounded-[36px] text-neutral-200 text-sm sm:text-base border-2 border-neutral-600 hover:bg-blue-600 basic-transition hover:text-neutral-200 hover:border-blue-600 inline-flex justify-center text-center w-full font-bold leading-[125%]"
              >
                <span>{block.button}</span>
              </a>
            </div>
          </div>

          {/* Articles */}
          <div className="mt-6 sm:mt-10 lg:mt-[70px] w-full">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-[30px]">
              {block.articles?.map((article: any, i: number) => (
                <a
                  key={i}
                  href={article.link || "#"}
                  className="w-full lg:w-[calc(50%-15px)] flex flex-col rounded-2xl overflow-hidden"
                >
                  <div className="flex flex-col flex-1 bg-[#23272f] rounded-2xl">
                    {/* Image + Label */}
                    <div className="relative">
                      <div className="h-[180px] sm:h-[220px] lg:h-[304px] w-full">
                        {article.image ? (
                          <Image
                            src={
                              article.image.cloudinaryUrl || article.image.url
                            }
                            alt={article.title}
                            width={1000}
                            height={545}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-neutral-700" />
                        )}
                      </div>
                      {article.text && (
                        <div className="absolute left-4 sm:left-6 top-4 sm:top-[34px] flex flex-wrap gap-2 sm:gap-4">
                          <div
                            className={`py-1.5 sm:py-2 px-3 sm:px-4 rounded-[36px] text-xs sm:text-sm text-white font-semibold tracking-[0.28px] uppercase ${
                              i === 0 ? "bg-violet-500" : "bg-orange-400"
                            }`}
                          >
                            {article.text}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card content */}
                    <div className="py-5 sm:py-6 lg:py-8 px-5 sm:px-7 lg:px-10 flex flex-col flex-1 border border-[#94A0B8CC] rounded-2xl rounded-t-none">
                      <div>
                        <span className="text-[10px] sm:text-xs text-neutral-400 font-semibold tracking-[0.24px] uppercase block">
                          {article.date}
                        </span>
                        <h4 className="text-lg sm:text-xl lg:text-[30px] font-semibold text-neutral-200 leading-[150%] mt-3 sm:mt-4">
                          {article.title}
                        </h4>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );


          default:
            return (
              <div key={i}>
                <p>Unknown block: {block.blockType}</p>
              </div>
            );
        }
      })}
    </div>
  );
};

export default RenderBlock;
