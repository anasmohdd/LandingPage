import React from "react";
import ParticlesHero from "./ParticleBackground";
import { RiArrowRightSLine } from "react-icons/ri";

const Hero = () => {
  return (
    <div id="who-we-are" className="relative min-h-screen flex flex-col justify-center items-center bg-black text-white overflow-hidden pt-[12vh]">
      <ParticlesHero />

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full px-6 md:px-12 lg:px-24">
        {/* Left: Headings */}
      <div className="w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0">
  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
    TOGETHER WE
  </h1>
  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mt-4 text-white md:ml-40 lg:ml-44">
    REINVENTED
  </h1>
</div>



        {/* Right: Supporting Text */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="h-2 w-16 sm:w-20 bg-blue-700 mb-8 sm:mb-12"></div>

          {/* Paragraphs */}
          <p className="mb-4 text-lg md:text-xl lg:text-2xl font-medium max-w-xl">
            Together, we can reinvent your business.
          </p>
          <p className="mb-6 text-base md:text-lg lg:text-xl max-w-2xl">
            Reinvention is about breaking industry norms. Our wide range of
            capabilities, ecosystem partnerships and unmatched industry
            expertise can help your business become the next best version of
            itself.
          </p>

          <a
  href="#what-we-do"
  className="flex items-center gap-2 px-1 py-2 text-white font-bold text-lg transition hover:text-blue-400"
>
  See what we do
  <span className="inline-block">
    <RiArrowRightSLine className="bg-blue-700 text-2xl" />
  </span>
</a>

        </div>
      </div>
    </div>
  );
};

export default Hero;

