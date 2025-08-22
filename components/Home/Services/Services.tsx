// components/CardGrid.tsx
"use client";

import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const CardGrid = () => {
  const cards = [
    {
      id: 1,
      title: "Card 1",
      img: "/images/img1.jpg",
      label: "Big Data & Analytics",
      description: "Big Data & Analytics helps organizations make informed decisions by analyzing vast amounts of data."
    },
    {
      id: 2,
      title: "Card 2",
      img: "/images/img2.jpg",
      label: "Consultancy",
      description: "Consultancy services provide expert advice to optimize your business strategy and operations."
    },
    {
      id: 3,
      title: "Card 3",
      img: "/images/img3.jpg",
      label: "HR & staffing",
      description: "HR & staffing solutions connect the right talent with the right opportunities efficiently."
    },
    {
      id: 4,
      title: "Card 4",
      img: "/images/img4.jpg",
      label: "Cybersecurity",
      description: "Cybersecurity protects your systems and data from unauthorized access and digital threats."
    },
    {
      id: 5,
      title: "Card 5",
      img: "/images/img5.jpg",
      label: "Consultancy",
      description: "Our consultancy team excels at guiding digital transformation and business innovation."
    },
    {
      id: 6,
      title: "Card 6",
      img: "/images/img6.jpg",
      label: "Sustainability",
      description: "Sustainability practices help reduce environmental impact while enhancing business resilience."
    },
    {
      id: 7,
      title: "Card 7",
      img: "/images/img7.jpg",
      label: "Cloud",
      description: "Cloud services offer scalable and flexible IT solutions that empower your business growth."
    },
    {
      id: 8,
      title: "Card 8",
      img: "/images/img8.jpg",
      label: "Metaverse",
      description: "Explore new digital realms with Metaverse technology to engage customers innovatively."
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Section Label */}
      <h2 className="w-full max-w-6xl text-3xl text-white mb-8">
        Services
      </h2>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px] w-full max-w-6xl">
        {cards.map((card) => (
          <div
            key={card.id}
            className="relative group shadow-lg overflow-hidden cursor-pointer bg-center bg-cover w-[270px] h-[340px]"
            style={{ backgroundImage: `url(${card.img})` }}
          >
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
                className="absolute bottom-4 right-4 text-white font-semibold px-4 py-2 pb-[7px]
                  opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
                  transition duration-500 ease-in-out inline-flex items-center"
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


// // components/CardGrid.tsx
// "use client";

// import React from "react";
// import { IoIosArrowForward } from "react-icons/io";

// const CardGrid = () => {
//   const cards = [
//     { id: 1, title: "Card 1", img: "/images/img1.jpg", label: "Big Data & Analytics" },
//     { id: 2, title: "Card 2", img: "/images/img2.jpg", label: "Consultancy" },
//     { id: 3, title: "Card 3", img: "/images/img3.jpg", label: "HR & staffing" },
//     { id: 4, title: "Card 4", img: "/images/img4.jpg", label: "Cybersecurity" },
//     { id: 5, title: "Card 5", img: "/images/img5.jpg", label: "Consultancy" },
//     { id: 6, title: "Card 6", img: "/images/img6.jpg", label: "Sustainability" },
//     { id: 7, title: "Card 7", img: "/images/img7.jpg", label: "Cloud" },
//     { id: 8, title: "Card 8", img: "/images/img8.jpg", label: "Metaverse" },
//   ];

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center p-6">
//       {/* Section Label */}
//       <h2 className="w-full max-w-6xl text-3xl  text-white mb-8">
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
//                 Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.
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




// components/CardGrid.tsx
// "use client";

// import React from "react";
// import { IoIosArrowForward } from "react-icons/io";

// const CardGrid = () => {
//   const cards = [
//     { id: 1, title: "Card 1", img: "/images/img1.jpg", label: "Big Data & Analytics" },
//     { id: 2, title: "Card 2", img: "/images/img2.jpg", label: "Consultancy" },
//     { id: 3, title: "Card 3", img: "/images/img3.jpg", label: "HR & staffing" },
//     { id: 4, title: "Card 4", img: "/images/img4.jpg", label: "Cybersecurity" },
//     { id: 5, title: "Card 5", img: "/images/img5.jpg", label: "Consultancy" },
//     { id: 6, title: "Card 6", img: "/images/img6.jpg", label: "Sustainability" },
//     { id: 7, title: "Card 7", img: "/images/img7.jpg", label: "Cloud" },
//     { id: 8, title: "Card 8", img: "/images/img8.jpg", label: "Metaverse" },
//   ];

//   return (
//     <div className="min-h-screen flex items-center justify-center p-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px] w-full max-w-6xl">
//         {cards.map((card) => (
//           <div
//             key={card.id}
//             className="relative group shadow-lg overflow-hidden cursor-pointer bg-center bg-cover w-[270px] h-[340px]"
//             style={{ backgroundImage: `url(${card.img})` }}
//           >
//             {/* Unique label per card */}
//             <span className="absolute top-4 left-4 z-10 text-white text-xl font-bold px-3 py-1 ">
//               {card.label}
//             </span>


//             {/* Hover overlay with text sliding from right and button sliding from bottom */}
//             <div className="absolute inset-0 text-white flex items-center justify-center text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#000000cc] to-[#401307]">
//               <span className="w-full transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out">
//                 Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.
//               </span>

//     <button
//      className="absolute bottom-4 right-4 text-white font-semibold px-4 py-2 pb-[7px] 
//      opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 
//      transition duration-500 ease-in-out inline-flex items-center">
//        <span className="hover:border-b-2 hover:border-white transition-all">
//         Expand
//         </span>
//         <IoIosArrowForward className="ml-2" />
//     </button>
    
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CardGrid;




// // components/CardGrid.tsx
// "use client";

// import React from "react";

// const CardGrid = () => {
//   const cards = [
//     { id: 1, title: "Card 1", img: "/images/img1.jpg", label: "Big Data & Analytics" },
//     { id: 2, title: "Card 2", img: "/images/img2.jpg", label: "Consultancy" },
//     { id: 3, title: "Card 3", img: "/images/img3.jpg", label: "HR & staffing" },
//     { id: 4, title: "Card 4", img: "/images/img4.jpg", label: "Cybersecurity" },
//     { id: 5, title: "Card 5", img: "/images/img5.jpg", label: "Consultancy" },
//     { id: 6, title: "Card 6", img: "/images/img6.jpg", label: "Sustainability" },
//     { id: 7, title: "Card 7", img: "/images/img7.jpg", label: "Cloud" },
//     { id: 8, title: "Card 8", img: "/images/img8.jpg", label: "Metaverse" },
//   ];

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px] w-full max-w-6xl">
//         {cards.map((card) => (
//           <div
//             key={card.id}
//             className="relative group shadow-lg overflow-hidden cursor-pointer bg-center bg-cover w-[290px] h-[350px]"
//             style={{ backgroundImage: `url(${card.img})` }}
//           >
//             {/* Unique label per card */}
//             <span className="absolute top-4 left-4 z-10 text-white text-xl font-bold px-3 py-1 ">
//               {card.label}
//             </span>

//             {/* Overlay for title */}
//             <div className="p-6 flex items-center justify-center h-40 bg-black/40">
//               <h2 className="text-xl font-semibold text-white">
//                 {card.title}
//               </h2>
//             </div>

//             {/* Hover description and Expand button with gradient maroon to black background */}
//             <div className="absolute inset-0 text-white flex items-center justify-center text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-[#000000cc] to-[#401307]">
//               <span className="w-full">
//                 Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.
//               </span>
//               <button
//   className="absolute bottom-4 right-4 text-white font-semibold px-4 py-2 pb-[7px] border-b-0 hover:border-b-2
//    hover:border-white transition-all"
// >
//                 Expand 
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CardGrid;




// // components/CardGrid.tsx
// "use client";

// import React from "react";

// const CardGrid = () => {
//   const cards = [
//     { id: 1, title: "Card 1", img: "/images/img1.jpg" },
//     { id: 2, title: "Card 2", img: "/images/img2.jpg" },
//     { id: 3, title: "Card 3", img: "/images/img3.jpg" },
//     { id: 4, title: "Card 4", img: "/images/img4.jpg" },
//     { id: 5, title: "Card 5", img: "/images/img5.jpg" },
//     { id: 6, title: "Card 6", img: "/images/img6.jpg" },
//     { id: 7, title: "Card 7", img: "/images/img7.jpg" },
//     { id: 8, title: "Card 8", img: "/images/img8.jpg" },
//   ];

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
//         {cards.map((card) => (
//           <div
//             key={card.id}
//             className="relative group shadow-lg overflow-hidden cursor-pointer bg-center bg-cover"
//             style={{ backgroundImage: `url(${card.img})` }}
//           >
//             {/* Overlay for title */}
//             <div className="p-6 flex items-center justify-center h-40 bg-black/40">
//               <h2 className="text-xl font-semibold text-white">
//                 {card.title}
//               </h2>
//             </div>

//             {/* Hover description */}
//             <div className="absolute inset-0 bg-black bg-opacity-80 text-white flex items-center justify-center text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//               Cybersecurity is the practice of protecting systems, networks, and
//               programs from digital attacks.
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CardGrid;




// // components/CardGrid.tsx
// "use client";

// import React from "react";

// const CardGrid = () => {
//   const cards = [1, 2, 3, 4];
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
//         {cards.map((card, i) => (
//           <div
//             key={i}
//             className="relative group bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
//           >
//             {/* Card content */}
//             <div className="p-6 flex items-center justify-center h-40">
//               <h2 className="text-xl font-semibold text-gray-800">
//                 Card {card}
//               </h2>
//             </div>

//             {/* Hover description */}
//             <div className="absolute inset-0 bg-black bg-opacity-80 text-white flex items-center justify-center text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//               Cybersecurity is the practice of protecting systems, networks, and
//               programs from digital attacks.
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CardGrid;



// import React from 'react'
// import ServiceCard from './ServiceCard'

// const Services = () => {
//   return <div className='pt-16 pb-16'>
//     <h1 className='text-center text-2xl md:text-4xl xl:text-5xl font-bold  text-white'>Services</h1>

//     <div className='w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 
//     xl:grid-cols-4 gap-10 mt-20 items-center'>
//         <div>
//             <ServiceCard 
//             name="ui and img"
//             description = "designig"/>
//         </div>
//         <div>
//             <ServiceCard 
//             name="ui and im"
//             description = "designig"/>
//         </div>
//         <div>
//             <ServiceCard 
//             name="uid img"
//             description = "designig"/>
//         </div>
//         <div>
//             <ServiceCard 
//             name="img"
//             description = "designig"/>
//         </div>

//     </div>
//   </div>
// }

// export default Services
