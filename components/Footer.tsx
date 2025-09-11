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
  cloudinaryUrl : string;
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
  icon: { url: string , cloudinaryUrl : string;};
  
}

interface FooterData {
  logo?: { url: string ,cloudinaryUrl : string;};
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
            {/* Desktop Footer */}
            <div
                className="hidden px-50 pb-10  py-5 lg:block relative "
                style={{
                    backgroundImage: `url(https://www.zert.com/images/footerBlueCircleMobile.svg), url(https://www.zert.com/images/footerPurpleCircleMobile.svg)`,
                    backgroundPosition: `-20% -60%, 50% -40%`,
                    backgroundRepeat: "no-repeat, no-repeat",
                    backgroundSize: "auto, auto",
                }}
            >
                <div className="container mx-auto">
                    <div className="pt-16 pb-12 flex justify-between gap-16">
                        {/* Left Side */}
                        <div className="flex flex-col  w-[22%]">
                            <div className="flex gap-3 items-center ">
                                {footer.logo && (
                                    <Image
                                        src={footer.logo.cloudinaryUrl||footer.logo.url}
                                        alt="logo"
                                        width={60}
                                        height={60}
                                        className="object-contain"
                                    />
                                )}
                                <span className="font-bold text-3xl text-gray-100">
                                    {footer.logoname}
                                </span>
                            </div>
                            <p className="mt-6 max-w-xs text-lg text-neutral500">
                                {footer.copyright}
                            </p>
                        </div>

                        {/* Right Side */}
                        <div className="flex gap-16 ">
                            {/* Sections */}
                            <ul className="grid grid-cols-2 gap-30">
                                {footer.sections?.map((section, i) => (
                                    <li key={i} >
                                        <p className="mb-4 text-md text-neutral500 font-semibold uppercase tracking-wider ">
                                            {section.title}
                                        </p>
                                        <div className="flex flex-col gap-3 mt-10">
                                            {section.links?.map((link, j) => (
                                                <a
                                                    key={j}
                                                    href={link.url}
                                                    className="text-lg  text-white hover:text-[#1462FF] transition-colors"
                                                >
                                                    {link.label}
                                                </a>
                                            ))}
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            {/* Newsletter */}
                            <div className="max-w-70">
                                <p className="mb-4 text-md text-neutral500 font-semibold uppercase tracking-wider">
                                    {footer.newsletter.title}
                                </p>
                                <p className="mb-4 text-lg text-white   ">
                                    {footer.newsletter.description}
                                </p>
                                <form className="relative">
                                    <input
                                        type="email"
                                        placeholder={footer.newsletter.placeholder}
                                        className="pl-4 pr-12 py-4 border border-gray-500 mt-8 rounded-full w-full bg-transparent text-lg text-neutral-200 focus:border-[#1462FF] focus:outline-none placeholder:text-white"
                                    />
                                    <button
                                        type="submit"
                                        className="absolute top-9 right-1 h-13 w-13 flex items-center justify-center bg-[#313845] rounded-full hover:bg-[#3f4756] transition"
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
                </div>

                {/* Bottom Bar */}
                <div className="">
                    <div className="container mx-auto py-4 flex justify-between items-center text-lg">
                        {/* Translation */}
                        {footer.translation && (
                            <div
                                className="relative cursor-pointer"
                                onClick={() => setLangOpen(!isLangOpen)}
                            >
                                <Image
                                    src={footer.translation.cloudinaryUrl||footer.translation.url}
                                    alt="translate"
                                    className="h-7"
                                     width={60}
                                        height={60}
                                />
                                
                                {isLangOpen && (
                                    <ul className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-32">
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
                        <div className="flex gap-9 text-lg text-gray-400 ml-65">
                            {footer.legalLinks.map((item, i) => (
                                <Link
                                    href="/"
                                    key={i}
                                    className="hover:text-[#1462FF] hover:underline transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3 ">
                            {footer.socialLinks.map((item, i) => (
                                <a key={i} href={item.url}>
                                    <Image
                                        src={item.icon.cloudinaryUrl||item.icon.url}
                                        alt="image"
                                        className="h-7 w-7 hover:opacity-80 transition"
                                         width={60}
                                          height={60}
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
