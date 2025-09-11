"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";

interface ImageField {
  url: string;
  cloudinaryUrl: string;
}

interface Feature {
  heading: string;
  content: string;
  buttonText?: string;
  url?: string;
  icon?: ImageField;
  bgImage?: ImageField;
  sideImage?: ImageField;
}

interface Blocktype {
  features: Feature[];
}

export default function FeaturesSection({ block }: { block: Blocktype }) {
  const [activeFeature, setActiveFeature] = useState(0);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveFeature(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    featureRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#1b1f27] relative overflow-clip">
      {/* Sticky background */}
      <div className="absolute inset-0">
        {block.features?.[activeFeature]?.bgImage && (
          <div
            className="hidden lg:block h-screen w-[60%] lg:sticky top-0 left-100 bg-no-repeat bg-cover bg-center"
            style={{
              backgroundImage: `url(${
                block.features[activeFeature].bgImage.cloudinaryUrl ||
                block.features[activeFeature].bgImage.url
              })`,
            }}
          />
        )}
      </div>

      <div className="flex w-full lg:h-[300vh] bg-[#1b1f27] py-[54px] lg:py-0">
        <div className="container  mx-auto">
          <div className="flex w-full px-4 lg:px-12 ">
            {/* Left side feature list */}
            <div className="flex flex-col w-full justify-center gap-[100px] lg:gap-0 md:px-30   ">
              {block.features?.map((feature, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    featureRefs.current[i] = el;
                  }}
                  data-index={i}
                  className="w-full"
                >
                  <div className="flex flex-col justify-center lg:h-screen w-full relative z-10 max-w-[650px] lg:max-w-full mx-auto">
                    {/* Icon */}
                    {feature.icon && (
                      <div className="w-10 h-10 flex relative justify-center bg-[#3f7fff4d] rounded-full">
                        <Image
                          src={
                            feature.icon.cloudinaryUrl || feature.icon.url
                          }
                          alt={feature.heading + " icon"}
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                    )}

                    {/* Heading */}
                    <div className="mt-6">
                      <h3 className="text-[30px] lg:text-[58px] font-medium text-neutral-100 tracking-[-0.48px] leading-[120%]">
                        {feature.heading}
                      </h3>
                    </div>

                    {/* Content */}
                    <div className="mt-6 lg:mt-8 text-sm lg:text-lg text-neutral-400 font-medium">
                      <p>{feature.content}</p>
                    </div>

                    {/* Button */}
                    {feature.buttonText && (
                      <div className="mt-10">
                        <a
                          href={feature.url || "#"}
                          className="py-[16px] px-[46px] bg-transparent rounded-[36px] text-neutral-200 text-base border-2 border-neutral-600 hover:bg-blue-500 transition-all hover:border-blue-500 inline-flex justify-center text-center font-bold leading-[125%] w-[220px]"
                        >
                          {feature.buttonText}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Right sticky image (desktop) */}
            <div className="hidden lg:flex w-full lg:h-screen items-center relative lg:sticky lg:top-0 max-w-[750px] pt-[60px] lg:pt-20">
              {block.features?.[activeFeature]?.sideImage && (
                <div className="w-[850px] xl:w-[920px] h-[650px] xl:h-[680px] relative lg:absolute lg:left-0">
                  <Image
                    src={
                      block.features[activeFeature].sideImage.cloudinaryUrl ||
                      block.features[activeFeature].sideImage.url
                    }
                    alt={block.features[activeFeature].heading + " side image"}
                    width={705}
                    height={513}
                    className="w-full h-full rounded-2xl object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
