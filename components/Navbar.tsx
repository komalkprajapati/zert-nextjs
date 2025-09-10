"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

// ✅ Interfaces for Navbar Props
interface NavbarImage {
  url: string;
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

  const pathname = usePathname(); // e.g., /en/blog/post
  const locale = pathname?.split("/")[1] || "en";

  return (
    <>
      <div className="bg-[#23272f] text-white text-sm px-12 py-4 flex items-center gap-5">
        {navbar.smallLogo && (
          <Image
            src={`${process.env.NEXT_PUBLIC_API_URL}${navbar.smallLogo.url}`}
            alt="small-logo"
            width={45}
            height={45}
          />
        )}
        <span className="text-[17px] font-semibold">{navbar.headline}</span>
      </div>

      <header className="w-full sticky top-0 z-50">
        <nav className="sticky top-0 z-50 bg-[#1b1f27] text-white px-10 py-8 flex items-center justify-between">
          <div className="container mx-auto flex justify-evenly">
            <Link href={`/${locale}/`}>
              <div className="flex items-center justify-center gap-2">
                {navbar.logo && (
                  <Image
                    src={`${process.env.NEXT_PUBLIC_API_URL}${navbar.logo.url}`}
                    alt="logo"
                    width={60}
                    height={60}
                  />
                )}
                <span className="font-bold text-3xl text-gray-100">
                  {navbar.logoname}
                </span>
              </div>
            </Link>

            <ul className="flex items-center gap-6">
              {navbar.dropDown && (
                <li
                  className="relative cursor-pointer"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-lg hover:text-blue-500 transition-all">
                      {navbar.dropDown.label}
                    </span>
                    {navbar.dropDown?.dIcon && (
                      <Image
                        src={`${process.env.NEXT_PUBLIC_API_URL}${navbar.dropDown.dIcon.url}`}
                        alt="dIcon"
                         width={20}
                    height={20}
                      />
                    )}
                  </div>
                  {isDropdownOpen && (
                    <ul className="absolute w-[300px] bg-[#1b1f27] rounded-2xl border border-gray-500 -ml-30 transition-all text-white shadow-md p-5">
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
                            src={`${process.env.NEXT_PUBLIC_API_URL}${item.icon.url}`}
                            className="h-12 w-12"
                            alt="icon"
                            height={20}
                            width={20}
                          />
                          <Link href={`/${locale}${item.url}`} className="text-lg">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )}

              <div className="flex gap-10 text-lg">
                {navbar.links?.map((link, i) => (
                  <li key={i} className="hover:text-blue-500 transition-all">
                    <Link href={`/${locale}${link.url}`}>{link.navLink}</Link>
                  </li>
                ))}
              </div>
            </ul>

            <div className="flex items-center gap-10 relative">
              {navbar.translation && (
                <div
                  className="relative cursor-pointer"
                  onClick={() => setLangOpen(!isLangOpen)}
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_API_URL}${navbar.translation.url}`}
                    alt="translate"
                    className="h-7"
                    width={60}
                    height={60}
                  />

                  {isLangOpen && (
                    <ul className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-32">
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
                className="border border-gray-400 px-15 text-lg py-4 rounded-full font-semibold hover:bg-white hover:text-black transition"
              >
                {navbar.signupButton}
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
