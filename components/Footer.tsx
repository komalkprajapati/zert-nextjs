// components/Footer.tsx
"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

interface FooterLink {
  label: string;
  url: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface Newsletter {
  title: string;
  description: string;
  placeholder: string;
}

interface Translation {
  url: string;
  cloudinaryUrl: string;
}

interface LanguageOption {
  code: string;
  label: string;
}

interface LegalLink {
  label: string;
  url: string;
}

interface SocialLink {
  url: string;
  icon: { url: string; cloudinaryUrl: string };
}

interface FooterData {
  logo?: { url: string; cloudinaryUrl: string };
  logoname: string;
  copyright: string;
  sections?: FooterSection[];
  newsletter: Newsletter;
  translation?: Translation;
  languageSelector?: LanguageOption[];
  legalLinks: LegalLink[];
  socialLinks: SocialLink[];
}

export default function Footer({ footer }: { footer: FooterData }) {
  const [isLangOpen, setLangOpen] = useState(false);

  return (
    <footer className="bg-[#23272f] text-[#94a0b8]">
      {/* Responsive Wrapper */}
      <div
        className="px-6 md:px-12 lg:px-20 py-10 relative"
        style={{
          backgroundImage: `url(https://www.zert.com/images/footerBlueCircleMobile.svg), url(https://www.zert.com/images/footerPurpleCircleMobile.svg)`,
          backgroundPosition: `-20% -60%, 50% -40%`,
          backgroundRepeat: "no-repeat, no-repeat",
          backgroundSize: "auto, auto",
        }}
      >
        <div className="container mx-auto">
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">
            {/* Left Side */}
            <div className="flex flex-col w-full lg:w-[22%]">
              <div className="flex gap-3 items-center">
                {footer.logo && (
                  <Image
                    src={footer.logo.cloudinaryUrl || footer.logo.url}
                    alt="logo"
                    width={60}
                    height={60}
                    className="object-contain w-10 h-10 md:w-[60px] md:h-[60px]"
                  />
                )}
                <span className="font-bold text-2xl md:text-3xl text-gray-100">
                  {footer.logoname}
                </span>
              </div>
              <p className="mt-6 max-w-sm text-base md:text-lg text-neutral-400">
                {footer.copyright}
              </p>
            </div>

            {/* Right Side */}
            <div className="flex flex-col md:flex-row gap-12 lg:gap-16 w-full">
              {/* Sections */}
              <ul className="grid grid-cols-2 gap-10 flex-1">
                {footer.sections?.map((section, i) => (
                  <li key={i}>
                    <p className="mb-4 text-sm md:text-md text-neutral-400 font-semibold uppercase tracking-wider">
                      {section.title}
                    </p>
                    <div className="flex flex-col gap-3">
                      {section.links?.map((link, j) => (
                        <a
                          key={j}
                          href={link.url}
                          className="text-base md:text-lg text-white hover:text-[#1462FF] transition-colors"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Newsletter */}
              <div className="flex-1 max-w-md">
                <p className="mb-4 text-sm md:text-md text-neutral-400 font-semibold uppercase tracking-wider">
                  {footer.newsletter.title}
                </p>
                <p className="mb-4 text-base md:text-lg text-white">
                  {footer.newsletter.description}
                </p>
                <form className="relative">
                  <input
                    type="email"
                    placeholder={footer.newsletter.placeholder}
                    className="pl-4 pr-12 py-3 md:py-4 border border-gray-500 mt-4 md:mt-8 rounded-full w-full bg-transparent text-base md:text-lg text-neutral-200 focus:border-[#1462FF] focus:outline-none placeholder:text-white"
                  />
                  <button
                    type="submit"
                    className="absolute top-[14px] md:top-9 right-1 h-11 w-11 md:h-13 md:w-13 flex items-center justify-center bg-[#313845] rounded-full hover:bg-[#3f4756] transition"
                  >
                    <svg
                      className="-rotate-45"
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                    >
                      <path
                        d="M19 12L5 12M14 17L19 12M14 7L19 12"
                        stroke="#fff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm md:text-lg">
            {/* Translation */}
            {footer.translation && (
              <div
                className="relative cursor-pointer"
                onClick={() => setLangOpen(!isLangOpen)}
              >
                <Image
                  src={footer.translation.cloudinaryUrl || footer.translation.url}
                  alt="translate"
                  width={40}
                  height={40}
                  className="h-6 w-6 md:h-7 md:w-7"
                />
                {isLangOpen && (
                  <ul className="absolute left-0 md:right-0 mt-2 bg-white text-black rounded shadow-md w-28 md:w-32">
                    {footer.languageSelector?.map((lang, i) => (
                      <li key={i} className="px-4 py-2 hover:bg-gray-200">
                        <Link href={lang.code}>{lang.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-9 text-gray-400">
              {footer.legalLinks.map((item, i) => (
                <Link
                  href={item.url}
                  key={i}
                  className="hover:text-[#1462FF] hover:underline transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {footer.socialLinks.map((item, i) => (
                <a key={i} href={item.url}>
                  <Image
                    src={item.icon.cloudinaryUrl || item.icon.url}
                    alt="social"
                    width={40}
                    height={40}
                    className="h-6 w-6 md:h-7 md:w-7 hover:opacity-80 transition"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
