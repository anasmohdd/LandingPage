"use client";

import React from "react";
import Image from "next/image";
import { IoIosArrowForward } from "react-icons/io";

const CardGrid = () => {
  const cards = [
    {
      id: 1,
      title: "Card 1",
      img: "/images/img1.jpg",
      label: "Big Data & Analytics",
      description:
        "Big Data & Analytics helps organizations make informed decisions by analyzing vast amounts of data.",
    },
    {
      id: 2,
      title: "Card 2",
      img: "/images/img2.jpg",
      label: "Consultancy",
      description:
        "Consultancy services provide expert advice to optimize your business strategy and operations.",
    },
    {
      id: 3,
      title: "Card 3",
      img: "/images/img3.jpg",
      label: "HR & staffing",
      description:
        "HR & staffing solutions connect the right talent with the right opportunities efficiently.",
    },
    {
      id: 4,
      title: "Card 4",
      img: "/images/img4.jpg",
      label: "Cybersecurity",
      description:
        "Cybersecurity protects your systems and data from unauthorized access and digital threats.",
    },
    {
      id: 5,
      title: "Card 5",
      img: "/images/img5.jpg",
      label: "Consultancy",
      description:
        "Our consultancy team excels at guiding digital transformation and business innovation.",
    },
    {
      id: 6,
      title: "Card 6",
      img: "/images/img6.jpg",
      label: "Sustainability",
      description:
        "Sustainability practices help reduce environmental impact while enhancing business resilience.",
    },
    {
      id: 7,
      title: "Card 7",
      img: "/images/img7.jpg",
      label: "Cloud",
      description:
        "Cloud services offer scalable and flexible IT solutions that empower your business growth.",
    },
    {
      id: 8,
      title: "Card 8",
      img: "/images/img8.jpg",
      label: "Metaverse",
      description:
        "Explore new digital realms with Metaverse technology to engage customers innovatively.",
    },
  ];

  return (
    <div
      id="what-we-do"
      className="min-h-screen flex flex-col items-center justify-center p-6"
    >
      {/* Section Label */}
      <h2 className="w-full max-w-6xl text-3xl text-white mb-8">Services</h2>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px] w-full max-w-6xl">
        {cards.map((card) => (
          <div
            key={card.id}
            className="relative group shadow-lg overflow-hidden cursor-pointer w-[270px] h-[340px] rounded"
          >
            {/* Image - Next.js Image component */}
            <Image
              src={card.img}
              alt={card.label}
              layout="fill"
              objectFit="cover"
              className="absolute inset-0 w-full h-full"
              priority={card.id <= 2} // optionally prioritize first 2 images
            />

            {/* Unique label per card */}
            <span className="absolute top-4 left-4 z-10 text-white text-xl font-bold px-3 py-1">
              {card.label}
            </span>

            {/* Hover overlay */}
            <div className="absolute inset-0 text-white flex items-center justify-center text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#000000cc] to-[#300D05]">
              <span className="w-full transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out">
                {card.description}
              </span>

              <button
                className="absolute bottom-4 right-4 text-white font-semibold px-4 py-2 pb-[7px] opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition duration-500 ease-in-out inline-flex items-center"
                aria-label={`Expand ${card.label}`}
              >
                <span className="hover:border-b-2 hover:border-white transition-all">
                  Expand
                </span>
                <IoIosArrowForward className="ml-2" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardGrid;


// "use client";

// import React from "react";
// import { IoIosArrowForward } from "react-icons/io";

// const CardGrid = () => {
//   const cards = [
//     {
//       id: 1,
//       title: "Card 1",
//       img: "/images/img1.jpg",
//       label: "Big Data & Analytics",
//       description: "Big Data & Analytics helps organizations make informed decisions by analyzing vast amounts of data."
//     },
//     {
//       id: 2,
//       title: "Card 2",
//       img: "/images/img2.jpg",
//       label: "Consultancy",
//       description: "Consultancy services provide expert advice to optimize your business strategy and operations."
//     },
//     {
//       id: 3,
//       title: "Card 3",
//       img: "/images/img3.jpg",
//       label: "HR & staffing",
//       description: "HR & staffing solutions connect the right talent with the right opportunities efficiently."
//     },
//     {
//       id: 4,
//       title: "Card 4",
//       img: "/images/img4.jpg",
//       label: "Cybersecurity",
//       description: "Cybersecurity protects your systems and data from unauthorized access and digital threats."
//     },
//     {
//       id: 5,
//       title: "Card 5",
//       img: "/images/img5.jpg",
//       label: "Consultancy",
//       description: "Our consultancy team excels at guiding digital transformation and business innovation."
//     },
//     {
//       id: 6,
//       title: "Card 6",
//       img: "/images/img6.jpg",
//       label: "Sustainability",
//       description: "Sustainability practices help reduce environmental impact while enhancing business resilience."
//     },
//     {
//       id: 7,
//       title: "Card 7",
//       img: "/images/img7.jpg",
//       label: "Cloud",
//       description: "Cloud services offer scalable and flexible IT solutions that empower your business growth."
//     },
//     {
//       id: 8,
//       title: "Card 8",
//       img: "/images/img8.jpg",
//       label: "Metaverse",
//       description: "Explore new digital realms with Metaverse technology to engage customers innovatively."
//     },
//   ];

//   return (
//     <div id="what-we-do" className="min-h-screen flex flex-col items-center justify-center p-6">
//       {/* Section Label */}
//       <h2 className="w-full max-w-6xl text-3xl text-white mb-8">
//         Services
//       </h2>

//       {/* Card Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px] w-full max-w-6xl">
//         {cards.map((card) => (
//           <div
//             key={card.id}
//             className="relative group shadow-lg overflow-hidden cursor-pointer bg-center bg-cover w-[270px] h-[340px]"
//             style={{ backgroundImage: `url(${card.img})` }}
//           >
//             {/* Unique label per card */}
//             <span className="absolute top-4 left-4 z-10 text-white text-xl font-bold px-3 py-1">
//               {card.label}
//             </span>

//             {/* Hover overlay */}
//             <div className="absolute inset-0 text-white flex items-center justify-center text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#000000cc] to-[#300D05]">
//               <span className="w-full transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out">
//                 {card.description}
//               </span>

//               <button
//                 className="absolute bottom-4 right-4 text-white font-semibold px-4 py-2 pb-[7px]
//                   opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
//                   transition duration-500 ease-in-out inline-flex items-center"
//               >
//                 <span className="hover:border-b-2 hover:border-white transition-all">
//                   Expand
//                 </span>
//                 <IoIosArrowForward className="ml-2" />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CardGrid;