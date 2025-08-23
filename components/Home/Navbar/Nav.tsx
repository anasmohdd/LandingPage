"use client";
import { Navlinks } from "@/constant/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { IoCallOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { HiBars3BottomRight } from "react-icons/hi2";
import { RiArrowDownSLine } from "react-icons/ri";

type Props = {
  openNav: () => void;
};

const Nav = ({ openNav }: Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      else setNavBg(false);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[10000] h-[12vh] w-full transition-all duration-200 ${
        navBg ? "bg-[#0f142ed9] shadow-md" : "bg-transparent"
      }`}
    >
      <div className="flex items-center h-full justify-between w-[92%] mx-auto">
        {/* LOGO */}
        <div className="flex items-center space-x-2">
          <div className="h-10 w-auto flex items-center justify-center overflow-hidden">
            <img
              src="/images/imp.png"
              alt="Blackcoffer Logo"
              className="w-32 h-auto object-contain sm:w-40"
            />
          </div>
        </div>

        {/* NAV LINKS - desktop only */}
        <div className="hidden lg:flex items-center space-x-10">
  {Navlinks.map((link) => (
    <Link
      key={link.id}
      href={link.url}
      className="text-base text-white hover:text-cyan-400 font-medium transition-all duration-200 flex items-center"
    >
      {link.label}
      <span className="ml-2 flex items-center">
        <RiArrowDownSLine className="text-2xl" />
      </span>
    </Link>
  ))}
</div>


        {/* Right Buttons */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Search Icon */}
          <button className="p-2 text-lg sm:text-xl cursor-pointer text-white rounded-md hover:bg-gray-700 transition">
            <IoIosSearch />
          </button>

          {/* Contact Button - hidden on xs */}
          <Link href="#contacts" className="hidden sm:flex">
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium text-white cursor-pointer bg-gray-600 opacity-90 hover:bg-gray-900 transition-all duration-300">
            <IoCallOutline className="text-lg" />
            <span>Contact Us</span>
          </button>
          </Link>


          {/* Hamburger menu - mobile only */}
          <HiBars3BottomRight
            onClick={openNav}
            className="text-white w-7 h-7 sm:w-8 sm:h-8 cursor-pointer lg:hidden hover:text-cyan-400 transition"
          />
        </div>
      </div>
    </nav>
  );
};

export default Nav;
