"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

interface NavbarImage {
  url: string;
  cloudinaryUrl: string;
}

interface NavbarDropDownItem {
  icon: NavbarImage;
  url: string;
  label: string;
}

interface NavbarDropDown {
  label: string;
  dIcon?: NavbarImage;
  items?: NavbarDropDownItem[];
}

interface NavbarLink {
  url: string;
  navLink: string;
}

interface NavbarLanguage {
  code: string;
  languageName: string;
}

interface NavbarData {
  smallLogo?: NavbarImage;
  headline?: string;
  logo?: NavbarImage;
  logoname: string;
  dropDown?: NavbarDropDown;
  links?: NavbarLink[];
  translation?: NavbarImage;
  languages?: NavbarLanguage[];
  url?: string;
  signupButton: string;
}

export default function Navbar({ navbar }: { navbar: NavbarData }) {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isLangOpen, setLangOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = usePathname();
  const locale = pathname?.split("/")[1] || "en";

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#23272f] text-white text-xs md:text-sm px-4 md:px-12 py-2 md:py-4 flex items-center gap-3 md:gap-5">
        {navbar.smallLogo && (
          <Image
            src={navbar.smallLogo.cloudinaryUrl || navbar.smallLogo.url}
            alt="small-logo"
            width={35}
            height={35}
            className="w-8 h-8 md:w-[45px] md:h-[45px]"
          />
        )}
        <span className="text-[14px] md:text-[17px] font-semibold">{navbar.headline}</span>
      </div>

      {/* Navbar */}
      <header className="w-full sticky top-0 z-50">
        <nav className="sticky top-0 z-50 bg-[#1b1f27] text-white px-4 md:px-10 py-4 md:py-8 flex items-center justify-between">
          <div className="container mx-auto flex justify-between md:justify-evenly items-center">
            {/* Logo */}
            <Link href={`/${locale}/`}>
              <div className="flex items-center gap-2">
                {navbar.logo && (
                  <Image
                    src={navbar.logo.cloudinaryUrl || navbar.logo.url}
                    alt="logo"
                    width={50}
                    height={50}
                    className="w-10 h-10 md:w-[60px] md:h-[60px]"
                  />
                )}
                <span className="font-bold text-xl md:text-3xl text-gray-100">
                  {navbar.logoname}
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-6">
              {navbar.dropDown && (
                <li
                  className="relative cursor-pointer"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <span className="text-lg hover:text-blue-500 transition-all">
                      {navbar.dropDown.label}
                    </span>
                    {navbar.dropDown?.dIcon && (
                      <Image
                        src={navbar.dropDown.dIcon.cloudinaryUrl || navbar.dropDown.dIcon.url}
                        alt="dIcon"
                        width={20}
                        height={20}
                      />
                    )}
                  </div>
                  {isDropdownOpen && (
                    <ul className="absolute w-[250px] md:w-[300px] bg-[#1b1f27] rounded-2xl border border-gray-500 -ml-20 md:-ml-30 transition-all text-white shadow-md p-3 md:p-5">
                      {navbar.dropDown.items?.map((item, i) => (
                        <li
                          key={i}
                          className={`px-4 py-2 flex items-center gap-5 ${
                            i === 0
                              ? "hover:bg-blue-500/30"
                              : i === 1
                              ? "hover:bg-green-500/30"
                              : i === 2
                              ? "hover:bg-pink-500/30"
                              : i === 3
                              ? "hover:bg-purple-500/30"
                              : i === 4
                              ? "hover:bg-orange-500/40"
                              : "hover:bg-blue-500/30"
                          } rounded-md transition-all`}
                        >
                          <Image
                            src={item.icon.cloudinaryUrl || item.icon.url}
                            className="h-10 w-10 md:h-12 md:w-12"
                            alt="icon"
                            height={20}
                            width={20}
                          />
                          <Link href={`/${locale}${item.url}`} className="text-base md:text-lg">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )}

              <div className="flex gap-6 md:gap-10 text-base md:text-lg">
                {navbar.links?.map((link, i) => (
                  <li key={i} className="hover:text-blue-500 transition-all">
                    <Link href={`/${locale}${link.url}`}>{link.navLink}</Link>
                  </li>
                ))}
              </div>
            </ul>

            {/* Right Side (Translation + Signup) */}
            <div className="hidden md:flex items-center gap-6 md:gap-10 relative">
              {navbar.translation && (
                <div
                  className="relative cursor-pointer"
                  onClick={() => setLangOpen(!isLangOpen)}
                >
                  <Image
                    src={navbar.translation.cloudinaryUrl || navbar.translation.url}
                    alt="translate"
                    className="h-6 md:h-7"
                    width={40}
                    height={40}
                  />
                  {isLangOpen && (
                    <ul className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-28 md:w-32">
                      {navbar.languages?.map((lang, i) => (
                        <li key={i} className="px-4 py-2 hover:bg-gray-200">
                          <Link href={`/${lang.code}`}>{lang.languageName}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <Link
                href={navbar.url || `/${locale}/`}
                className="border border-gray-400 px-6 md:px-15 text-base md:text-lg py-2 md:py-4 rounded-full font-semibold hover:bg-white hover:text-black transition"
              >
                {navbar.signupButton}
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="w-6 h-0.5 bg-white"></span>
              <span className="w-6 h-0.5 bg-white"></span>
              <span className="w-6 h-0.5 bg-white"></span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#1b1f27] text-white p-5 flex flex-col gap-4">
            {navbar.dropDown && (
              <div>
                <p className="font-semibold">{navbar.dropDown.label}</p>
                <ul className="mt-2 flex flex-col gap-3">
                  {navbar.dropDown.items?.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 hover:text-blue-500">
                      <Image
                        src={item.icon.cloudinaryUrl || item.icon.url}
                        alt="icon"
                        width={20}
                        height={20}
                      />
                      <Link href={`/${locale}${item.url}`}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {navbar.links?.map((link, i) => (
              <Link key={i} href={`/${locale}${link.url}`} className="hover:text-blue-500">
                {link.navLink}
              </Link>
            ))}

            {navbar.translation && (
              <div>
                <p className="font-semibold">Languages</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {navbar.languages?.map((lang, i) => (
                    <li key={i}>
                      <Link href={`/${lang.code}`}>{lang.languageName}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Link
              href={navbar.url || `/${locale}/`}
              className="border border-gray-400 px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition text-center"
            >
              {navbar.signupButton}
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
